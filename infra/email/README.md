# Email for theviralcompany.com.au

Mail to `hello@theviralcompany.com.au` is received by Amazon SES in Singapore
and forwarded to an existing inbox. Replying to a forwarded message goes to the
person who wrote it. The website build does not use anything in this folder.

- Originals are kept in S3 for 30 days, then deleted.
- Mail SES flags as spam is still forwarded, with `[Possible spam]` in the
  subject. Mail with a virus is not forwarded.

## Deploy

```sh
aws cloudformation deploy --profile glass --region ap-southeast-1 \
  --stack-name tvc-email --template-file infra/email/template.yaml \
  --capabilities CAPABILITY_IAM \
  --parameter-overrides HostedZoneId=<zone id> ForwardTo=<inbox>
aws ses set-active-receipt-rule-set --profile glass --region ap-southeast-1 \
  --rule-set-name tvc-email
```

Do not deploy this to Sydney (`ap-southeast-2`). Only one SES rule set can be
active per region, and the one there receives mail for another domain.

## If mail stops arriving

Look at the forwarder's log in CloudWatch. The original message is in the S3
bucket for 30 days.
