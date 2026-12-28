# Book a demo form

The form on `/book-a-demo` posts here, and each request is emailed with Amazon
SES. Requests are not stored, and their contents are not logged.

Spam protection: a hidden field, a minimum time on the page, length limits, a
limit of about 12 requests a minute, and `[Possible spam]` in the subject when a
message contains a link.

## Deploy

```sh
aws cloudformation deploy --profile glass --region ap-southeast-1 \
  --stack-name tvc-demo-form --template-file infra/demo-form/template.yaml \
  --capabilities CAPABILITY_IAM --parameter-overrides SendTo=<inbox>
```

Put the stack's `FormUrl` output in `demoFormUrl` in `src/app/site.config.ts`.
It runs in Singapore because the domain is verified in SES there.
