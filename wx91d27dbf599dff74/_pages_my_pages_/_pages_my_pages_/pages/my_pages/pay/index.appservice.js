$gwx18_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_38 || [];
function gz$gwx18_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLoading']])
Z([[2,'!'],[[7],[3,'isReturn']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_38=true;
var x=['./pages/my_pages/pay/index.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_38_1()
var aXQ=e_[x[0]].i
var tYQ=_v()
_(r,tYQ)
if(_oz(z,0,e,s,gg)){tYQ.wxVkey=1
}
var eZQ=_v()
_(r,eZQ)
if(_oz(z,1,e,s,gg)){eZQ.wxVkey=1
}
_ai(aXQ,x[1],e_,x[0],18,2)
var b1Q=_v()
_(r,b1Q)
var o2Q=_oz(z,3,e,s,gg)
var x3Q=_gd(x[0],o2Q,e_,d_)
if(x3Q){
var o4Q=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
b1Q.wxXCkey=3
x3Q(o4Q,o4Q,b1Q,gg)
gg.f=cur_globalf
}
else _w(o2Q,x[0],19,14)
tYQ.wxXCkey=1
eZQ.wxXCkey=1
aXQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/pay/index.wxml'] = [$gwx18_XC_38, './pages/my_pages/pay/index.wxml'];else __wxAppCode__['pages/my_pages/pay/index.wxml'] = $gwx18_XC_38( './pages/my_pages/pay/index.wxml' );
	;__wxRoute = "pages/my_pages/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/pay/index.js";define("pages/my_pages/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var n={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(n[e]=t[e]);return n.default=t,n}var n=require("../../../common/logger"),e=t(require("../../../common/toast/toast")),o=require("../../../bases/page"),r=t(require("./model")),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../common/wxcontext")),c=t(require("../../../common/fe_report/usability")),u=new n.Logger("my/nonSecretPay");new o.JDPage({data:{isReturn:!1,isLoading:!0,pins:[],textTimer:null,jumpTimer:null},onLoad:function(){this.getContractPay()},onShow:function(){this.data.isReturn&&this.returnToAccount()},onUnload:function(){clearTimeout(this.textTimer),clearTimeout(this.jumpTimer)},getContractPay:function(){var t=this;this.textTimer=setTimeout(function(){t.setData({tips:"环境安全，检测通过",isLoading:!1})},2700),r.contractpappay().then(function(n){t.setData({contractData:n}),r.accountInfo().then(function(n){var o=[];n&&n.currPinInfo&&n.currPinInfo.pin&&o.push(n.currPinInfo.pin),n&&n.otherPinInfo&&n.otherPinInfo.forEach(function(t){t.pin&&o.push(t.pin)}),o.length>0?t.setData({tips:"环境安全，检测通过",isLoading:!1,pins:o}):(e.show({content:"开通失败，请稍后再试"}),setTimeout(function(){t.returnToAccount()},2e3))})}).catch(function(n){u.error(n),n&&n.errcode&&(e.show({content:n.msg||"开通失败，请稍后再试"}),setTimeout(function(){t.returnToAccount()},2e3))})},jumpToContractSucc:function(){c.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(0),this.setData({isReturn:!0})},jumpToContractFail:function(){c.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(1),this.returnToAccount()},returnToAccount:function(){this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/my/accountv2.shtml?sceneid=11110&state=0&rurl="+(2===i.default.JD.cookie.get("wxapp_type")?encodeURIComponent("/pages/pingou/account/index"):encodeURIComponent("/pages/my/index/index"))+"&ptag=7414.1.5"},{method:"redirectTo"})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/pay/index.js'});require("pages/my_pages/pay/index.js");