$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./cwx/component/perInfoProtectGuide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cwx/component/perInfoProtectGuide/index.wxml'] = [$gwx0_XC_0, './cwx/component/perInfoProtectGuide/index.wxml'];else __wxAppCode__['cwx/component/perInfoProtectGuide/index.wxml'] = $gwx0_XC_0( './cwx/component/perInfoProtectGuide/index.wxml' );
	;__wxRoute = "cwx/component/perInfoProtectGuide/index";__wxRouteBegin = true;__wxAppCurrentFile__="cwx/component/perInfoProtectGuide/index.js";define("cwx/component/perInfoProtectGuide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../cwx"),n=require("../../ext/perInfoProtect/checkRediToGuide"),c=wx.canIUse("exitMiniProgram");(0,t.CPage)({pageId:"10650098384",isPIPGPage:!0,data:{canIUseExit:c,rejectBtnText:c?"不同意":"若您不同意，请点击右上角关闭小程序",descList:[[{text:"感谢您使用携程旅行！"}],[{text:"我们非常重视您的个人信息和隐私保护。依据最新法律法规要求，我们更新了"},{text:"《个人信息保护指引》",url:"https://contents.ctrip.com/activitysetupapp/mkt/index/infopectionguide?popup=close"},{text:"。"}],[{text:"为向您提供更好的旅行服务，在使用我们的产品前，请您阅读完整版"},{text:"《服务协议》",url:"https://contents.ctrip.com/huodong/privacypolicyh5/index?type=1"},{text:"和"},{text:"《个人信息保护指引》",url:"https://contents.ctrip.com/activitysetupapp/mkt/index/infopectionguide?popup=close"},{text:"的所有条款，包括："}],[{text:"1、为向您提供包括账户注册、旅游服务预订、交易支付在内的基本功能，我们可能会基于具体业务场景收集您的个人信息；"}],[{text:"2、我们会基于您的授权来为您提供更好的旅行服务，这些授权包括定位（为您精确推荐附近的优质旅游资源）、设备信息（为实现信息推送，保障账户和交易安全，获取包括IMEI、 IMSI、MAC在内的设备标识符）、存储权限（更改头像、发送社区动态、保存图片到本地等），您有权拒绝或取消这些授权；"}],[{text:"3、我们会基于先进的技术和管理措施保护您个人信息的安全；"}],[{text:"4、未经您的同意，我们不会将您的个人信息共享给第三方；"}],[{text:"5、为向您提供更好的携程网络会员服务，您同意提供及时、详尽及准确的个人资料；"}],[{text:"6、您在享用携程网络会员服务的同时，授权并同意接受携程向您的电子邮件、手机、通信地址等发送商业信息，包括不限于最新的携程产品信息、促销信息等。若您选择不接受携程提供的各类信息服务，您可以按照携程提供的相应设置拒绝该类信息服务。"}]]},navToUrl:function(e){e&&e.target&&e.target.dataset&&e.target.dataset.url&&wx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify({url:encodeURIComponent(e.target.dataset.url)})})},handleAgree:function(e){(0,n.setUserAllowCache)();var c=(0,n.getEnterPageInfo)(),o=c.path,a=c.query,i="redirectTo";t.__global.tabbar.includes(o)&&(i="switchTab");var r=o;for(var u in a)a.hasOwnProperty(u)&&(r+=(r.includes("?")?"&":"?")+"".concat(u,"=").concat(a[u]));r="/".concat(r),this.sendUbt("handleAgree",{routeType:i,url:r}),t.cwx[i]({url:r})},sendUbt:function(o,a){var i=(0,n.getEnterPageInfo)(),r=i.path,u=i.query;t.cwx.sendUbtByPage.ubtDevTrace("weapp_perInfoProtect_guide_".concat(o),e({path:r,query:JSON.stringify(u),canIUseExit:c},a))},handleReject:function(e){this.sendUbt("handleReject",{}),c&&((0,n.setUserRejectCache)(),wx.exitMiniProgram({success:function(e){},fail:function(e){},complete:function(e){}}))},onLoad:function(e){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cwx/component/perInfoProtectGuide/index.js'});require("cwx/component/perInfoProtectGuide/index.js");