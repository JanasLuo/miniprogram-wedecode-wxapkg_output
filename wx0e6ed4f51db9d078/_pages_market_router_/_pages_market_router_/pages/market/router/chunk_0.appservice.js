$gwx32_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx32_XC_0 || [];
function gz$gwx32_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image'])
Z([3,'widthFix'])
Z([3,'https://images4.c-ctrip.com/img3/marketing/2017/08/wx_marathon/user_photo03.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx32_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx32_XC_0=true;
var x=['./pages/market/router/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx32_XC_0_1()
var oB=_mz(z,'cimage',['class',0,'mode',1,'src',1],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx32_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx32_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/router/index.wxml'] = [$gwx32_XC_0, './pages/market/router/index.wxml'];else __wxAppCode__['pages/market/router/index.wxml'] = $gwx32_XC_0( './pages/market/router/index.wxml' );
	;__wxRoute = "pages/market/router/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/router/index.js";define("pages/market/router/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../cwx/cwx.js"),a=require("../common/utils.js");(0,e.CPage)({pageId:"10650012625",data:{count:0},onLoad:function(t){var o=this,r=t.q,i=void 0===r?"":r,c=t.qrpageid,n=void 0===c?"":c;if(i||n){var u={},d="",g="";i?(g=decodeURIComponent(i),u.qrPageID=a.getUrlQuery(g,"QRPageID")?a.getUrlQuery(g,"QRPageID"):1,d=a.getUrlQuery(g,"auth")||""):u.qrPageID=n,u.platform="WechatUrl",e.cwx.request({url:"/restapi/soa2/12673/getQrcodeConfigRule",data:u,success:function(a){if(wx.j("51F"),o.ubtTrace(102646,{pageName:"common_midPage_wechat",step:"getRuleSuccess",pageId:"10650012625",ruleConfig:a.data.rule,openid:e.cwx.cwx_mkt.openid||""}),a.data&&a.data.rule){var t=a.data.rule;d.length>0?o.delQrcodeConfigRule(u.qrPageID,d,t):o.goTargetUrl(t)}else o.goHome()},fail:function(a){wx.j("KB0"),console.log("信息获取失败:",a),o.ubtTrace(102646,{pageName:"common_midPage_wechat",step:"getRuleFail",pageId:"10650012625",openid:e.cwx.cwx_mkt.openid||"",errorMessage:a}),o.goHome()}}),this.ubtTrace(102646,{pageName:"common_midPage_wechat",step:"pageOnload",pageId:"10650007823",h5Url:g,openid:e.cwx.cwx_mkt.openid||""})}else wx.showToast({title:"二维码信息有误",icon:"loading",duration:5e3})},goTargetUrl:function(a){var t=this;if(wx.j("zXd"),a)if(-1!==a.indexOf("pages/home/homepage"))e.cwx.reLaunch({url:"/"+a.trim()});else if(a.includes("pages/you/destination/destination")||a.includes("pages/you/lvpaiHome/lvpaiHome")||a.includes("pages/schedule/index/index")||a.includes("pages/myctrip/index/index"))e.cwx.switchTab({url:"/"+a.trim()});else{var o=a.trim();"/"!=o[0]&&(o="/"+o),e.cwx.redirectTo({url:o,fail:function(e){wx.j("KYW"),t.ubtTrace(102646,{targetUrl:a,errmsg:"错误信息："+(e&&e.errMsg)}),t.goHome()}})}else this.ubtTrace(102646,{targetUrl:"目标页为空"}),this.goHome()},goHome:function(){wx.j("Z76"),e.cwx.switchTab({url:"/pages/home/homepage"})},delQrcodeConfigRule:function(a,t,o){wx.j("MO8");var r=this;e.cwx.request({url:"/restapi/soa2/12673/delQrcodeConfigRule",data:{qrPageID:a,auth:t},success:function(e){wx.j("KHV"),0===parseInt(e.data.errcode)?r.goTargetUrl(o):(r.setData({count:r.data.count+1}),r.data.count>2?r.goHome():r.delQrcodeConfigRule(a,t,o))},fail:function(e){wx.j("xiw"),r.setData({count:r.data.count+1}),r.data.count>2?r.goHome():r.delQrcodeConfigRule(a,t,o)}})}});
},{isPage:true,isComponent:true,currentFile:'pages/market/router/index.js'});require("pages/market/router/index.js");