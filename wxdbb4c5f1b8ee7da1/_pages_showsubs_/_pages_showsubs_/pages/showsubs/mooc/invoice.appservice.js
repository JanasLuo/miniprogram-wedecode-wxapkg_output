$gwx14_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_59 || [];
function gz$gwx14_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'validateForm'])
Z([3,'page mooc-invoice'])
Z([3,'mooc-invoice-title field'])
Z([[2,'=='],[[7],[3,'selectedTitleType']],[1,2]])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_59=true;
var x=['./pages/showsubs/mooc/invoice.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_59_1()
var xOQ=e_[x[0]].j
var oPQ=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var fQQ=_n('view')
_rz(z,fQQ,'class',2,e,s,gg)
var cRQ=_v()
_(fQQ,cRQ)
if(_oz(z,3,e,s,gg)){cRQ.wxVkey=1
}
var hSQ=_v()
_(fQQ,hSQ)
if(_oz(z,4,e,s,gg)){hSQ.wxVkey=1
}
cRQ.wxXCkey=1
hSQ.wxXCkey=1
_(oPQ,fQQ)
_(r,oPQ)
_ic(x[1],e_,x[0],e,s,r,gg);
xOQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_59";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/mooc/invoice.wxml'] = [$gwx14_XC_59, './pages/showsubs/mooc/invoice.wxml'];else __wxAppCode__['pages/showsubs/mooc/invoice.wxml'] = $gwx14_XC_59( './pages/showsubs/mooc/invoice.wxml' );
	;__wxRoute = "pages/showsubs/mooc/invoice";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/mooc/invoice.js";define("pages/showsubs/mooc/invoice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t},e=getApp();e.MoviePage({data:{appid:null,authed:!1,isFormValidated:!1,invoice:{}},onLoad:function(t){var i=this,n=t.tpOrderId,o=t.total,a=t.orderId;this.options=t;var s=e.store.get("_show_config")||{};this.setData({selectedTitleType:1,selectedInvoiceType:s.public_class_electronic_invoice?2:1,orderId:a,tpOrderId:n,total:o,config:s,eTicketAuthed:!1}),wx.chooseInvoiceTitle&&e.off("show").on("show",(function(t){var e=t.referrerInfo;e&&e.extraData&&(i.setData({eTicketAuthed:!0}),i.onSubmit())}))},getInvoice:function(){var t=this,e=function(){wx.chooseInvoiceTitle({success:function(e){e&&(/^1\d{10}$/.test(e.telephone)||(e.telephone=""));var i={headName:e.title,registrationNum:e.taxNumber,companyAddr:e.companyAddress,bankAddr:e.bankName,bankAccount:e.bankAccount,headPhone:e.telephone};t.setData({selectedTitleType:0==e.type?2:1,invoice:i})}})};wx.getSetting({success:function(t){t.authSetting["scope.invoiceTitle"]?e():wx.authorize({scope:"scope.invoiceTitle",success:function(t){e()}})}})},onShow:function(){this.getAuthInfo()},onHide:function(){},onUnload:function(){},getAuthInfo:function(){var t=this;e.request().post("/myshow/ajax/tx/wxOrderInvoiceAuth/query").host("showApi").header("content-type","application/json").config("loading",1).send({orderId:this.options.orderId,type:this.data.config.public_class_ticket_authType,source:"wxa",redirectUrl:"pages/showsubs/mooc/invoice"}).end().then((function(t){return t.body})).then((function(e){var i=e.data,n=e.code;if(e.msg,200===n&&i){var o=i.appid,a=i.auth_url,s=i.authed;s?(t.data.eTicketAuthed=!0,t.onSubmit()):o&&a&&t.setData({appid:o,auth_url:a,authed:s})}else t.toast("提交失败,请稍后再试[Server]")})).catch((function(e){t.toast("提交失败,请稍后再试[Client]")}))},validateForm:function(e){var i=e.detail.value;Object.keys(i).forEach((function(t){i[t]=(i[t]+"").trim()}));var n=i.headType,o=(i.bankAddr,i.bankAccount,i.headName),a=i.registrationNum,s=(i.companyAddr,i.headPhone),c=(i.invoiceType,i.orderId,i.email);if(!o)return this.toast("请填写发票抬头");if(!c)return this.toast("请填写邮箱");if(2==n){if(!a)return this.toast("请填写纳税人识别号");if(a.length<15||a.length>18)return this.toast("请输入正确的纳税人识别号")}if(s&&!/^[-0-9]+$/.test(s))return this.toast("请填写正确的手机号");this.setData({invoice:t({},this.data.invoice,i),isFormValidated:!0}),this.toast("开票信息验证成功！")},onSubmit:function(){var t=this,i=this.data.invoice;return i.invoiceType=2,i.headType=this.data.selectedTitleType,i.orderId=this.options.orderId,e.request().post("/myshow/ajax/tx/wxinvoice/insert").host("showApi").header("content-type","application/json").config("loading",1).send(this.data.invoice).end().then((function(t){return t.body})).then((function(e){var i=e.data,n=e.code,o=e.msg;200===n&&i?(t.toast("提交成功"),setTimeout((function(){var e,i=t.options,n=i.orderId,o=i.orderDetailPageType;e=2===o?"/pages/showsubs/order/v2/detail?id="+n:"/pages/showsubs/order/detail?id="+n+"&orderDetailPageType="+(o||""),wx.redirectTo({url:e})}),1500)):t.toast(o||"提交失败,请稍后再试[Server]")}))},gotoOtherMini:function(){var t=this;wx.showModal({title:"温馨提示",content:"请保证您的开票信息正确无误，如有误将无法通过本平台修改。您可以先提交开票申请，发票将在【本场演出结束后1天内】为您开具。",success:function(e){e.confirm&&wx.navigateToMiniProgram({appId:t.data.appid,path:t.data.auth_url})}})},changeTitleType:function(t){this.setData({selectedTitleType:t.detail.value})},changeInvoiceType:function(t){this.setData({selectedInvoiceType:t.detail.value})},onTitleInput:function(t){this.setData({"invoice.headName":t.detail.value})},onTaxIDInput:function(t){this.setData({"invoice.registrationNum":t.detail.value})},onAddressInput:function(t){this.setData({"invoice.companyAddr":t.detail.value})},onPhoneNumInput:function(t){this.setData({"invoice.headPhone":t.detail.value})},onBankAccountInput:function(t){this.setData({"invoice.bankAccount":t.detail.value})},onBankAddrInput:function(t){this.setData({"invoice.bankAddr":t.detail.value})},onEmailInput:function(t){this.setData({"invoice.email":t.detail.value})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/mooc/invoice.js'});require("pages/showsubs/mooc/invoice.js");