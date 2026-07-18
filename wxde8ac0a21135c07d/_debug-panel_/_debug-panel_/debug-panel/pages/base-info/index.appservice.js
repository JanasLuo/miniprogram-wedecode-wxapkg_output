$gwx3_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
function gz$gwx3_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'info-container'])
Z([[6],[[7],[3,'infoData']],[3,'length']])
Z([[7],[3,'infoData']])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([3,'info-item'])
Z([3,'lft-txt'])
Z([3,'true'])
Z([3,'copyClick'])
Z([3,'rgt-txt'])
Z([[6],[[7],[3,'item']],[3,'val']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_1=true;
var x=['./debug-panel/pages/base-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_1_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_n('view')
_rz(z,lK,'class',4,oH,hG,gg)
var aL=_mz(z,'scroll-view',['class',5,'scrollX',1],[],oH,hG,gg)
_(lK,aL)
var tM=_mz(z,'scroll-view',['bindtap',7,'class',1,'data-val',2,'scrollX',3],[],oH,hG,gg)
_(lK,tM)
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,2,cF,e,s,gg,fE,'item','index','')
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
oD.wxXCkey=3
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['debug-panel/pages/base-info/index.wxml'] = [$gwx3_XC_1, './debug-panel/pages/base-info/index.wxml'];else __wxAppCode__['debug-panel/pages/base-info/index.wxml'] = $gwx3_XC_1( './debug-panel/pages/base-info/index.wxml' );
	;__wxRoute = "debug-panel/pages/base-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="debug-panel/pages/base-info/index.js";define("debug-panel/pages/base-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../../../@babel/runtime/helpers/typeof"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=getApp(),o="globalDataInfo",r="storageInfo",i="mtPerfInfo",c="pageStackInfo";a({data:{extendInfo:{},infoData:{}},onLoad:function(t){var a=t.title,n=void 0===a?"":a;e.setNavigationBarTitle({title:n}),this.initData(n)},initData:function(t){var a,s,u,f=this;switch(t){case o:(u=n.globalData)&&(a=this.handleData(u));break;case r:e.showLoading({title:"读取中"}),this.getStorage().then((function(t){a=f.handleData(t),f.setData({infoData:a},(function(){e.hideLoading()}))}));break;case i:(s=n.mtHomePerformance)&&(a=Object.keys(s).map((function(t){return{key:t,step:s[t].step,val:s[t].duration}})));break;case c:e.showToast({title:"第一项为当前页面！",icon:"none",duration:5e3}),a=getCurrentPages().reverse().map((function(t){return{key:t.route,val:f.getUrl(t)}}))}t!==r&&a&&this.setData({infoData:a})},getUrl:function(t){var e=Object.keys(t.options).map((function(e){return"".concat(e,"=").concat(t.options[e])}));return"/".concat(t.route,"?").concat(e.join("&"))},handleData:function(e){var a=[];return Object.keys(e).forEach((function(n){var o=e[n];o&&a.push({key:n,val:"object"!==t(o)?"".concat(o):JSON.stringify(o)})})),a},copyClick:function(t){var a=(t.currentTarget.dataset||{}).val;e.setClipboardData({data:a})},getStorage:function(){var t={},a=this;return new Promise((function(n){e.getStorageInfo({success:function(o){var r=o.currentSize,i=o.keys,c=o.limitSize;a.setData({extendInfo:"".concat(r,"kb/").concat(c,"kb")}),i.forEach((function(a){t[a]=e.getStorageSync(a)})),n(t)}})}))}});
},{isPage:true,isComponent:true,currentFile:'debug-panel/pages/base-info/index.js'});require("debug-panel/pages/base-info/index.js");