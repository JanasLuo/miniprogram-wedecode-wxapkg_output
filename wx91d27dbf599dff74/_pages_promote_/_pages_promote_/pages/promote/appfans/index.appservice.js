$gwx52_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_0 || [];
function gz$gwx52_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_0=true;
var x=['./pages/promote/appfans/index.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],2,2)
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
else _w(oD,x[0],3,14)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/promote/appfans/index.wxml'] = [$gwx52_XC_0, './pages/promote/appfans/index.wxml'];else __wxAppCode__['pages/promote/appfans/index.wxml'] = $gwx52_XC_0( './pages/promote/appfans/index.wxml' );
	;__wxRoute = "pages/promote/appfans/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/promote/appfans/index.js";define("pages/promote/appfans/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},t=require("../../../bases/page.js"),o=require("../../../common/request/request.js"),r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../../common/modal/modal.js")),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../common/wxcontext"));new t.JDPage({data:{},onLoad:function(){var t=this;wx.showLoading(),o.request.get({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev37808.jsonp",ump:{bizId:"1634",opId:"1",errBizId:"1634",errOpId:"2",errRetId:"1"}}).then(function(e){var o=e.body;if(wx.hideLoading(),!(37808==o.pageId&&Array.isArray(o.data)&&o.data.length>0))throw new Error("pagev37808返回的格式不规范");var r="https:"+o.data[0].mp_url.replace(/^https?:/,"");t.$goto("/pages/h5/index?encode_url="+r,{},"redirectTo")}).catch(function(o){wx.hideLoading();var a="object"==(void 0===o?"undefined":e(o))?o.message?o.message:JSON.stringify(o):o;a=a.toString().replace(/,/g,"，").replace(/;/g,"；"),n.default.JD.report.umpBiz({bizid:"1634",operation:3,result:1,message:a}),r.show({title:"温馨提示",content:"活动异常火爆啦，请稍后再试",maxHeight:"360",align:"center",showCancel:!1,cancelText:"取消",cancelColor:"#000",confirmText:"去逛逛",confirmColor:"#3cc51f",success:function(){t.$goto("/pages/index/index")},fail:function(){},complete:function(){}})})}});
},{isPage:true,isComponent:true,currentFile:'pages/promote/appfans/index.js'});require("pages/promote/appfans/index.js");