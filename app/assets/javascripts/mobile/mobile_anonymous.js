/*   Copyright (c) 2010-2011, Diaspora Inc.  This file is
 *   licensed under the Affero General Public License version 3 or later.  See
 *   the COPYRIGHT file.
 */
// @license magnet:?xt=urn:btih:0b31508aeb0634b347b8270c7bee4d411b5d4109&dn=agpl-3.0.txt AGPL-v3-or-Later

// The subset of the mobile bundle that signed-out pages (sign in, sign up,
// password reset) actually use. Signed-out visitors cannot render any of the
// authenticated surfaces (publisher, comments, conversations, uploads), so
// their modules are not worth downloading before the visitor has an account.

//= require autosize/dist/autosize
//= require diaspora
//= require helpers/i18n
//= require mobile/mobile_application
//= require mobile/mobile_alert
// @license-end
