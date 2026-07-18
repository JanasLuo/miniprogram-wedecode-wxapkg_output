$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./edge/dev/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_v()
_(r,xC)
var oD=_oz(z,1,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],2,14)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['edge/dev/index.wxml'] = [$gwx1_XC_0, './edge/dev/index.wxml'];else __wxAppCode__['edge/dev/index.wxml'] = $gwx1_XC_0( './edge/dev/index.wxml' );
	;__wxRoute = "edge/dev/index";__wxRouteBegin = true;__wxAppCurrentFile__="edge/dev/index.js";define("edge/dev/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/slicedToArray");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[4441],{9:function(n,s,a){var c=a(6073),o=a(4595),i=a(4164),r=a(758),l=a.n(r),u=[{type:"scan",icon:"https://gw.alicdn.com/tfs/TB1HAXvbvWG3KVjSZFgXXbTspXa-64-64.svg",text:"扫一扫",url:"",spm:"dev.list.scan"},{type:"extract_qr",icon:"https://gw.alicdn.com/tfs/TB1_hLCt5_1gK0jSZFqXXcpaXXa-64-64.svg",text:"识别二维码",url:"",spm:"dev.list.extract_qr"},{type:"clearCache",icon:"https://gw.alicdn.com/tfs/TB1WXbHdlKw3KVjSZFOXXarDVXa-73-64.svg",text:"清除缓存",url:"",spm:"dev.list.clear"},{type:"getCache",subtype:"input",valueKey:"getCacheValue",text:"输入缓存Key：",btnText:"查询缓存",url:"",spm:"dev.list.get_cache"},{type:"bizpass",subtype:"input",valueKey:"mockSceneValue",text:"设置oneapi scene",btnText:"设置",url:"",spm:"dev.list.set_mock"},{type:"setmockcdn",text:"设置cdnmock",url:"",spm:"dev.list.mockcdn"},{type:"showGlobalVar",text:"查看全局变量",url:"",spm:"dev.list.global"}],p=a(7506),h=a(9914),d=a(4631),m=a(6540),v=a(9001),g=a.n(v),f=a(8185),y=a.n(f),x=a(8273),w=a.n(x),b=a(513),C=a.n(b),k=a(4848);Page((0,c.createPageConfig)((function(){var n=(0,m.useState)(""),s=t(n,2),a=s[0],c=s[1],r=(0,m.useState)("m"),v=t(r,2),f=v[0],b=v[1],_=(0,m.useState)({getCacheValue:"",mockSceneValue:""}),A=t(_,2),T=A[0],S=A[1],j=(0,m.useState)({}),N=t(j,2),q=N[0],X=N[1],O=(0,m.useState)({}),W=t(O,2),E=W[0],K=W[1];(0,m.useEffect)((function(){K(l().getEnv()),g().appVersion&&c(g().appVersion),b(g().getEnv());var e=l().getLaunchOptionsSync();y().sendPageEvent("".concat(y().spmA,".mydev.0.0"),"测试页面",e)}),[]);var V=function(e){b(e),g().changeEvn(e),l().getApp().init(),l().reLaunch({url:"/pages/home/index"})},M=function(e){switch(e.type){case"getCache":!function(e){if(e){var t=l().getStorageSync(e);l().showModal({showCancel:!1,title:"缓存值：",content:JSON.stringify(t)})}}(T[e.valueKey]);break;case"bizpass":!function(e){e=e.trim();var t=(0,x.get)("launchQuery");(0,x.set)("launchQuery",(0,o.A)((0,o.A)({},t),{},{query:(0,o.A)((0,o.A)({},(t||{}).query),{},{bizpass_mock_scene:e,bizpass_scene_mock:e,bizpass_mock_app:"damai_wechat_app",bizpass_mock_cms:"yes"})})),l().showToast({title:"设置成功！"})}(T[e.valueKey])}},z=function(e){switch(e.type){case"scan":l().scanCode({success:function(e){if(E.SWAN){if("QR_CODE"===e.scanType){var t=e.result||"";t.startsWith("http")||t.startsWith("/pages")||t.startsWith("pages")?C().navTo(t):l().showModal({showCancel:!1,content:"结果:"+e.result})}}else if("scanCode:ok"===e.errMsg)if("WX_CODE"===e.scanType)C().navTo(e.path);else{var n=e.result||"";n.startsWith("http")||n.startsWith("/pages")||n.startsWith("pages")?C().navTo(n,{},{alertRetry:!0}):l().showModal({showCancel:!1,content:"结果:"+e.result})}else l().showToast({title:"解析错误",icon:"none"})}});break;case"extract_qr":l().scanCode({success:function(e){E.SWAN?"QR_CODE"===e.scanType&&l().showModal({showCancel:!1,content:"结果:"+e.result}):"scanCode:ok"===e.errMsg?"WX_CODE"===e.scanType?l().showModal({showCancel:!1,title:"小程序码",content:"结果:"+e.path}):"QR_CODE"===e.scanType&&l().showModal({showCancel:!1,title:"二维码",content:"结果:"+e.result}):l().showModal({showCancel:!1,title:"解析失败",content:"请检查二维码是否有问题"})}});break;case"clearCache":l().showLoading({title:"清理中..."}),l().clearStorageSync(),l().hideLoading(),l().showToast({title:"清理完成"}),l().getApp().init(),l().reLaunch({url:"/pages/home/index"});break;case"showGlobalVar":!function(){var e={};Object.keys(w()).forEach((function(t){e[t]="currentInstance"===t?"currentInstance存在循环引用，无法转换，请通过console.log自行查看":w()[t]})),l().showModal({showCancel:!1,title:"全局变量",content:JSON.stringify(e)})}();break;case"setmockcdn":var t=!q;X(t),function(e){var t=(0,x.get)("launchQuery");(0,x.set)("launchQuery",(0,o.A)((0,o.A)({},t),{},{query:(0,o.A)((0,o.A)({},(t||{}).query),{},{bizpass_mock_type:e?"cdn":"none"})})),l().showToast({title:e?"开启":"关闭"})}(t)}};return(0,k.jsxs)("div",{className:"dev-tools",children:[(0,k.jsxs)("div",{className:"change-env",children:[(0,k.jsx)("div",{className:(0,i.A)("change-env-item",{selected:"m"===f}),onClick:function(){return V("m")},children:"线上"}),(0,k.jsx)("div",{className:(0,i.A)("change-env-item",{selected:"wapa"===f}),onClick:function(){return V("wapa")},children:"预发"}),(0,k.jsx)("div",{className:(0,i.A)("change-env-item",{selected:"waptest"===f}),onClick:function(){return V("waptest")},children:"日常"})]}),u.map((function(t){return(0,k.jsxs)("div",{className:"tool-item",onClick:function(){return z(t)},children:[(0,k.jsxs)("div",{className:"tool-item-container",children:[t.icon&&(0,k.jsx)("div",{className:"tool-item-icon",style:{backgroundImage:"url(".concat(t.icon,")")}}),"input"===t.subtype?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(p.A,{value:T[t.valueKey],className:"tool-item-input",placeholder:t.text,onChange:function(n,s){return function(t,n){S((function(s){return(0,o.A)((0,o.A)({},s),{},e({},n.valueKey,t))}))}(s.value,t)}}),(0,k.jsx)(h.A,{className:"tool-item-button",size:"large",onClick:function(){return M(t)},children:t.btnText})]}):(0,k.jsx)("div",{className:"tool-item-name",children:t.text})]}),(0,k.jsx)(d.A,{htmlColor:"#666"})]},t.text)})),a&&a.length>0&&(0,k.jsxs)("div",{className:"miniapp-version",onClick:function(){},children:["版本号 ",a]})]})}),"edge/dev/index",{root:{cn:[]}},{navigationBarTitleText:"工具"}||{}))},9001:function(e){e.exports=require("../../common/config")},8273:function(e){e.exports=require("../../global_data")},513:function(e){e.exports=require("../../lib/router/index")},8185:function(e){e.exports=require("../../lib/track/Tracker")}},function(e){e.O(0,[6907,8096,2076],(function(){return t=9,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'edge/dev/index.js'});require("edge/dev/index.js");