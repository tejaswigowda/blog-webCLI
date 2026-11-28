# Set up Google Analytics for a blog-webCLI site

{.lead} Create a Google Analytics 4 web stream, add its tag to a published blog, verify page views and optionally share the reports.

This guide uses the direct Google tag, the simplest route for a new setup. You need a Google account, a published blog-webCLI site, and permission to save settings to its GitHub repository. Google may change its interface or ask you to accept terms.

Analytics is optional. Google's script runs on your readers' pages and their browsers contact Google; it does not run in the editor preview. Review your privacy notice, consent obligations and Google settings before enabling it. This setup does not itself provide a consent banner or consent management.

## 1. Create a web stream

1. Open [Google Analytics](https://analytics.google.com/) and sign in. If this is your first Analytics account, choose **Start measuring** and follow the account and property setup. Otherwise, select the appropriate account and use **Admin → Create → Property** if you need a new property.
2. Name the property, select its reporting time zone and currency, and complete Google's business and terms prompts.
3. Add a **Web** data stream for your published site URL. Review the enhanced measurement options, name the stream and select **Create stream**.
4. Open the stream details and copy its **Measurement ID**, beginning with `G-`. For an existing stream, find it under **Admin → Data collection and modification → Data streams**.

See [Google's setup instructions](https://support.google.com/analytics/answer/9304153) if the account or stream screens differ. An existing property and stream can be reused; don't create another just for this tutorial.

## 2. Add the tag in blog-webCLI

1. Open [blog-webCLI](https://blog.webcli.app/), sign in and open your blog repository. Choose **Settings → Comments and analytics**.
2. In **Analytics script**, enter `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`, replacing `G-XXXXXXXXXX` with your own measurement ID.
3. Leave **Attributes** empty unless you specifically need a supported script attribute. Do not paste Google's entire HTML snippet into this field: blog-webCLI generates the initialization and script tags.
4. Choose **Save settings…**. Review the preflight, including the repository, branch, number of files and size, then choose **Commit and push**. Analytics changes regenerate the site's pages; a large blog can take time.
5. Wait for your hosting deployment to finish before checking the live site.

![The Analytics script and Attributes fields in blog-webCLI settings, with the existing script address masked](/about/tutorials/analytics-settings.png)

The script address is masked in this screenshot. Paste the URL into **Analytics script**, not **Attributes**.

**Already using Google Tag Manager?** Check the existing container and tags before replacing anything: a different container can stop existing tags from running, and adding a second Google tag can duplicate page views. Instead of the direct URL above, use `https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX` with your container ID. Configure a Google tag with your measurement ID and an All Pages trigger in that container, then submit and publish the container. blog-webCLI supports only the default `dataLayer`. Keep access to the existing container if you need its other tags.

## 3. Verify on the published site

Open the published site in a new tab, then in Analytics open **Reports → Realtime overview**. Look for your page title under **Views by Page title and screen name** and `page_view` under **Event count by Event name**. Realtime data can take a little time to appear; check the selected property and stream, and try a browser without an analytics blocker if nothing appears.

The editor preview doesn't execute the tag. A request appearing in browser developer tools is not by itself proof that Analytics received or processed it; check Realtime. Other visitors may also appear in the report.

## 4. Share reports with another Google user

1. In Analytics, select the correct property and open **Admin → Property access management**. You need the **Administrator** role to manage access.
2. Choose **+ → Add users**. Enter the person's Google account email address and press **Enter**. Enter the address alone, without a display name or angle brackets.
3. Select **Viewer** for read-only access to reports and configuration. Choose a more powerful role only if needed; for example, **Editor** can change property settings. Optional data restrictions can hide cost or revenue metrics.
4. Leave **Notify new users by email** checked if you want Google to send an invitation, then choose **Add**. The person signs in to Analytics with that Google account.

![Google Analytics role choices with Viewer selected](/about/tutorials/analytics-viewer-role.png)

Property access covers this property; it does not give access to a separate Google Tag Manager container. Manage Tag Manager access separately if needed.

## Remove analytics

To stop loading the configured analytics script, clear **Analytics script** in blog-webCLI settings, review the regenerated pages in the preflight and publish them. Verify the deployed site afterward. This does not delete historical Google Analytics data or remove tags installed separately.

[Tutorials and guides](/about/tutorials/) · [Open the editor](/)
