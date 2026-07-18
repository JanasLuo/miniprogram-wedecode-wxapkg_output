$gwx18_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_37 || [];
function gz$gwx18_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_37=true;
var x=['./pages/my_pages/newpay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/newpay/index.wxml'] = [$gwx18_XC_37, './pages/my_pages/newpay/index.wxml'];else __wxAppCode__['pages/my_pages/newpay/index.wxml'] = $gwx18_XC_37( './pages/my_pages/newpay/index.wxml' );
	;__wxRoute = "pages/my_pages/newpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/newpay/index.js";define("pages/my_pages/newpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../bases/page"),a=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/fe_report/usability")),e=require("../../my/index/const/const"),o=require("./reportManager");new t.JDPage({data:{contractData:{appId:"wxbd687630cd02ce1d",path:"pages/index/index",extraData:{appid:"wx91d27dbf599dff74",contract_code:"jd00792403051731380833470639",contract_display_account:"yuwen025",mch_id:"1410712202",notify_url:"https://psc-api-pre.jd.com/api/wx/wxSigningCallback",plan_id:"121106",request_serial:"4056314575823775744",sign:"E1840E7AB8543DA9C06F0264D46D2964",timestamp:"1709869200"}},isReturn:!1},onLoad:function(t){var e=t.miniSignParams;if(e){var o=decodeURIComponent(e);try{var n=JSON.parse(o);if(n&&n.extraData){var r=JSON.parse(n.extraData);n.extraData=r,this.setData({contractData:n}),console.log("get contract info111111=====>",n)}else a.report(26,1,"解析入参失败了"+e,57)}catch(t){a.report(26,1,"获取融合页的入参失败"+t,57)}}},onShow:function(){(0,o.reportExposure)({eid:"W_jdgwxcx_MyJD_accountSet_nopasswordpopup_expo",pageId:"W_jdgwxcx_MyJD_accountSet_page"}),this.data.isReturn&&this.returnToAccount()},onUnload:function(){},setNavInfo:function(t){var a=t.detail,e=a.isSupportNav,o=a.navHeight;console.log("get nav info======>",t.detail),this.setData({navHeight:o,isSupportNav:e})},returnToAccount:function(){var t=(0,e.getH5Url)("ACCOUNT");this.$goto("/pages/h5/index",{url:t+"?sceneid=11110&state=0&rurl="+encodeURIComponent("/pages/my/index/index")},{method:"redirectTo"})},jumpToContractMiniProgram:function(){(0,o.reportClick)({eid:"W_jdgwxcx_MyJD_accountSet_nopasswordpopup_click",pageId:"W_jdgwxcx_MyJD_accountSet_page"});var t=this;wx.navigateToMiniProgram({appId:this.data.contractData.appId,path:this.data.contractData.path,extraData:this.data.contractData.extraData,success:function(e){a.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(0),t.setData({isReturn:!0})},fail:function(e){a.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(1),t.returnToAccount()}})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/newpay/index.js'});require("pages/my_pages/newpay/index.js");