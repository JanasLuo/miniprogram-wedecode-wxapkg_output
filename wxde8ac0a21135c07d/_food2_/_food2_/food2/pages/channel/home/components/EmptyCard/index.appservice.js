$gwx54_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_13 || [];
function gz$gwx54_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'__rax-view EmptyCard--emptyCard-container--PWfOFGp'])
Z([a,[[7],[3,'__tagId']],[3,'-118']])
Z([3,'EmptyCard--emptyCard-image--PWfOFGp'])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d1']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_13=true;
var x=['./food2/pages/channel/home/components/EmptyCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_13_1()
var oFD=_v()
_(r,oFD)
if(_oz(z,0,e,s,gg)){oFD.wxVkey=1
var xGD=_n('view')
_rz(z,xGD,'class',1,e,s,gg)
var fID=_mz(z,'_hfe_max-image',['__tagId',2,'className',1,'source',2],[],e,s,gg)
_(xGD,fID)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,5,e,s,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/channel/home/components/EmptyCard/index.wxml'] = [$gwx54_XC_13, './food2/pages/channel/home/components/EmptyCard/index.wxml'];else __wxAppCode__['food2/pages/channel/home/components/EmptyCard/index.wxml'] = $gwx54_XC_13( './food2/pages/channel/home/components/EmptyCard/index.wxml' );
	;__wxRoute = "food2/pages/channel/home/components/EmptyCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/channel/home/components/EmptyCard/index.js";define("food2/pages/channel/home/components/EmptyCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@max/jsx2mp-runtime_1.0.11"),t=require("../../utils/render"),r=require("../../utils/lx"),a={uri:"https://p0.meituan.net/travelcube/651e8fb9a981bfb039a5679733b1bfc110772.png"};function i(t){var i,u=(null===(i=null==t?void 0:t.data)||void 0===i?void 0:i.couponType)||"0";(0,e.useEffect)((function(){(0,r.mvReport)(r.BID_EMPTY_CARD_MV,{type:u})}),[u]),this._updateChildProps("118",{source:a,className:"EmptyCard--emptyCard-image--PWfOFGp"}),this._updateData({_d0:a,_d1:null==t?void 0:t.title,_d2:null==t,_d3:void 0,_d4:t}),this._updateMethods({})}var u;u=(0,t.render)(i,"EmptyCard"),Component((0,e.createComponent)(u,{}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/channel/home/components/EmptyCard/index.js'});require("food2/pages/channel/home/components/EmptyCard/index.js");