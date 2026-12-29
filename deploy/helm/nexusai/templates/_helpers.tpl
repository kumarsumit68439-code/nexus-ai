{{/*
Guard rails. Helm only executes code inside a `define`, so these live in one
template that deployment.yaml includes — code at the top level of a _*.tpl file
is parsed and then silently discarded, which makes a bare `fail` there a no-op.
*/}}
{{- define "nexusai.validate" -}}
{{- if gt (int .Values.replicaCount) 1 -}}
{{- fail "nexusai: replicaCount must be 1 — stock NexusAI is a single Node process writing one SQLite file, and a second pod on the same volume corrupts it. For more capacity install the chart N times, each with its own PVC (see docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md -> Scale-out)." -}}
{{- end -}}
{{- if and .Values.secrets.create .Values.secrets.existingSecret -}}
{{- fail "nexusai: set either secrets.create=true or secrets.existingSecret, not both." -}}
{{- end -}}
{{- if ne .Values.persistence.accessMode "ReadWriteOnce" -}}
{{- fail "nexusai: persistence.accessMode must be ReadWriteOnce — a shared-write volume invites a second SQLite writer, which corrupts the database." -}}
{{- end -}}
{{- if ge (int .Values.config.shutdownTimeoutMs) (mul (sub (int .Values.terminationGracePeriodSeconds) (int .Values.preStopSleepSeconds)) 1000) -}}
{{- fail "nexusai: config.shutdownTimeoutMs must be smaller than (terminationGracePeriodSeconds - preStopSleepSeconds) * 1000, or the kubelet SIGKILLs the pod mid-drain and in-flight SSE streams are cut instead of drained." -}}
{{- end -}}
{{- end -}}

{{- define "nexusai.name" -}}
{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" -}}
{{- end -}}

{{- define "nexusai.fullname" -}}
{{- if .Values.fullnameOverride -}}
{{- .Values.fullnameOverride | trunc 63 | trimSuffix "-" -}}
{{- else -}}
{{- $name := default .Chart.Name .Values.nameOverride -}}
{{- if contains $name .Release.Name -}}
{{- .Release.Name | trunc 63 | trimSuffix "-" -}}
{{- else -}}
{{- printf "%s-%s" .Release.Name $name | trunc 63 | trimSuffix "-" -}}
{{- end -}}
{{- end -}}
{{- end -}}

{{- define "nexusai.chart" -}}
{{- printf "%s-%s" .Chart.Name .Chart.Version | replace "+" "_" | trunc 63 | trimSuffix "-" -}}
{{- end -}}

{{- define "nexusai.labels" -}}
helm.sh/chart: {{ include "nexusai.chart" . }}
{{ include "nexusai.selectorLabels" . }}
{{- if .Chart.AppVersion }}
app.kubernetes.io/version: {{ .Chart.AppVersion | quote }}
{{- end }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
app.kubernetes.io/part-of: nexusai
{{- end -}}

{{- define "nexusai.selectorLabels" -}}
app.kubernetes.io/name: {{ include "nexusai.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end -}}

{{- define "nexusai.serviceAccountName" -}}
{{- if .Values.serviceAccount.create -}}
{{- default (include "nexusai.fullname" .) .Values.serviceAccount.name -}}
{{- else -}}
{{- default "default" .Values.serviceAccount.name -}}
{{- end -}}
{{- end -}}

{{/*
Name of the Secret holding JWT_SECRET / API_KEY_SECRET / STORAGE_ENCRYPTION_KEY /
INITIAL_PASSWORD. Either the chart creates it or the operator points at one that
already exists; requiring exactly one of the two avoids a release that silently
starts with no auth secrets.
*/}}
{{- define "nexusai.secretName" -}}
{{- if .Values.secrets.create -}}
{{- include "nexusai.fullname" . -}}
{{- else if .Values.secrets.existingSecret -}}
{{- .Values.secrets.existingSecret -}}
{{- else -}}
{{- fail "nexusai: no secret configured. Set secrets.existingSecret to a pre-created Secret (recommended), or secrets.create=true with secrets.jwtSecret / apiKeySecret / storageEncryptionKey / initialPassword." -}}
{{- end -}}
{{- end -}}

{{- define "nexusai.pvcName" -}}
{{- if .Values.persistence.existingClaim -}}
{{- .Values.persistence.existingClaim -}}
{{- else -}}
{{- printf "%s-data" (include "nexusai.fullname" .) -}}
{{- end -}}
{{- end -}}
