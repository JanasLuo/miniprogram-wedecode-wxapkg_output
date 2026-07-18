$gwx13_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_12 || [];
function gz$gwx13_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_12=true;
var x=['./index/pages/h5/pdc/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_12_1()
var aRB=_v()
_(r,aRB)
if(_oz(z,0,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(r,tSB)
if(_oz(z,1,e,s,gg)){tSB.wxVkey=1
var eTB=_n('mt-back')
_(tSB,eTB)
}
else if(_oz(z,2,e,s,gg)){tSB.wxVkey=2
}
var bUB=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,bUB)
aRB.wxXCkey=1
tSB.wxXCkey=1
tSB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/pdc/h5.wxml'] = [$gwx13_XC_12, './index/pages/h5/pdc/h5.wxml'];else __wxAppCode__['index/pages/h5/pdc/h5.wxml'] = $gwx13_XC_12( './index/pages/h5/pdc/h5.wxml' );
	;__wxRoute = "index/pages/h5/pdc/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/pdc/h5.js";define("index/pages/h5/pdc/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js"),n=require("../../../../utils/util.js"),a=require("../h5-common.js"),r=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,c=require("../../../../utils/lx.js"),i=new n.Defer;r(e(e({},(0,a.createH5BaseObj)({},i,{onLoad:!0,onShow:!0,onHide:!0,onShareAppMessage:!0},"pdc")),{},{onShareAppMessage:function(e){if(this.shareParam)return this.shareParam;var n=this.guid();c.moduleClick("b_pdc_5quk1m73_mc",{custom:{share_uid:n,sharepagelink:e.webViewUrl}},{cid:"c_pdc_s9cstbg8",category:"pdc"});var a="";if("production"===t.config.env)a="pdc.dianping.com";else{var r=this.getSwimlane(e.webViewUrl);a="".concat(r?"".concat(r,"-sl-"):"","pdc.51ping.com")}var i=encodeURIComponent("https://".concat(a,"/merchants-settled/guide?mark=mt_fenxiang&share_uid=").concat(n));return{title:"上美团，免费管理店铺！",imageUrl:"https://p0.meituan.net/travelcube/c50d25343dee02644e6b13995bac906661255.png",path:"/index/pages/h5/pdc/h5?&f_userId=1&f_token=1&weburl=".concat(i)}},getSwimlane:function(e){var t=e.match(/^https?:\/\/([.\w-]+)-sl-/);return t?t[1]:""},guid:function(){var e=function(){return Math.floor(65536*(1+Math.random())).toString(16).substring(1)};return"".concat(e()).concat(e(),"-").concat(e(),"-").concat(e(),"-").concat(e(),"-").concat(e()).concat(e()).concat(e())}}));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/pdc/h5.js'});require("index/pages/h5/pdc/h5.js");