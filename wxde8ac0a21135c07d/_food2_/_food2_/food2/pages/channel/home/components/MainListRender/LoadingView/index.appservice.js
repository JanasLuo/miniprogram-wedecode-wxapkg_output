$gwx54_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_28 || [];
function gz$gwx54_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'index0'])
Z([3,'value'])
Z([[7],[3,'_d0']])
Z([3,'__loopKey_'])
Z([a,[[7],[3,'__tagId']],[3,'-38_'],[[6],[[7],[3,'value']],[3,'__loopKey_']]])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_28=true;
var x=['./food2/pages/channel/home/components/MainListRender/LoadingView/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_28_1()
var oHH=_v()
_(r,oHH)
if(_oz(z,0,e,s,gg)){oHH.wxVkey=1
var cIH=_v()
_(oHH,cIH)
var oJH=function(aLH,lKH,tMH,gg){
var bOH=_n('c-cea35d')
_rz(z,bOH,'__tagId',5,aLH,lKH,gg)
_(tMH,bOH)
return tMH
}
cIH.wxXCkey=4
_2z(z,3,oJH,e,s,gg,cIH,'value','index0','__loopKey_')
}
oHH.wxXCkey=1
oHH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/channel/home/components/MainListRender/LoadingView/index.wxml'] = [$gwx54_XC_28, './food2/pages/channel/home/components/MainListRender/LoadingView/index.wxml'];else __wxAppCode__['food2/pages/channel/home/components/MainListRender/LoadingView/index.wxml'] = $gwx54_XC_28( './food2/pages/channel/home/components/MainListRender/LoadingView/index.wxml' );
	;__wxRoute = "food2/pages/channel/home/components/MainListRender/LoadingView/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/channel/home/components/MainListRender/LoadingView/index.js";define("food2/pages/channel/home/components/MainListRender/LoadingView/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@max/jsx2mp-runtime_1.0.11"),r=require("../../../utils/mix/screenInfo/index.weapp"),t=require("../../../utils/mix/report/index.weapp"),i=require("../hook");function n(){var e=this,n=(0,i.useFirstRender)(),a=Math.round((0,r.windowHeight)()/172),o=[];try{o=new Array(a).fill(0).map((function(e,r){return r}))}catch(e){t.owl.reportError(e,{label:"new Array() 调用失败",tags:{windowHeight:(0,r.windowHeight)()}})}this._updateData({_d0:(n?o.slice(0,2):o).map((function(r,t){return{value:r,index0:t,__loopKey_:e._getUniqueKey?e._getUniqueKey("index0",r,t):t}}))}),this._updateMethods({}),this._clearKeyCache&&this._clearKeyCache()}var a;a=(0,e.memo)(n),Component((0,e.createComponent)(a,{}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/channel/home/components/MainListRender/LoadingView/index.js'});require("food2/pages/channel/home/components/MainListRender/LoadingView/index.js");