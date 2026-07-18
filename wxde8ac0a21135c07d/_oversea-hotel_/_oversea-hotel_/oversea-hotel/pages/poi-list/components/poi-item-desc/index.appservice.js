$gwx52_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_109 || [];
function gz$gwx52_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'poi-item-desc__row poi-item-desc__general'])
Z([[2,'!=='],[[7],[3,'scoreDisplay']],[1,'']])
Z([[2,'!=='],[[7],[3,'scoreDescription']],[1,'']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'score']],[1,0]],[[2,'!'],[[7],[3,'scoreDescription']]]])
Z([[2,'!=='],[[7],[3,'commentStr']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_109=true;
var x=['./oversea-hotel/pages/poi-list/components/poi-item-desc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_109_1()
var a6W=_n('view')
_rz(z,a6W,'class',0,e,s,gg)
var t7W=_v()
_(a6W,t7W)
if(_oz(z,1,e,s,gg)){t7W.wxVkey=1
}
var e8W=_v()
_(a6W,e8W)
if(_oz(z,2,e,s,gg)){e8W.wxVkey=1
}
var b9W=_v()
_(a6W,b9W)
if(_oz(z,3,e,s,gg)){b9W.wxVkey=1
}
var o0W=_v()
_(a6W,o0W)
if(_oz(z,4,e,s,gg)){o0W.wxVkey=1
}
t7W.wxXCkey=1
e8W.wxXCkey=1
b9W.wxXCkey=1
o0W.wxXCkey=1
_(r,a6W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/poi-list/components/poi-item-desc/index.wxml'] = [$gwx52_XC_109, './oversea-hotel/pages/poi-list/components/poi-item-desc/index.wxml'];else __wxAppCode__['oversea-hotel/pages/poi-list/components/poi-item-desc/index.wxml'] = $gwx52_XC_109( './oversea-hotel/pages/poi-list/components/poi-item-desc/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/poi-list/components/poi-item-desc/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/poi-list/components/poi-item-desc/index.js";define("oversea-hotel/pages/poi-list/components/poi-item-desc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{score:{type:Number,observer:function(t){this.setData({scoreDisplay:t>0?t.toFixed(1)+"":""})}},scoreDescription:String,comment:{type:String,value:"",observer:function(){this._resolveCommentStr()}},saleTag:String,posDesc:String},data:{commentStr:"",scoreDisplay:""},methods:{_resolveCommentStr:function(){var t=this.data.comment;this.setData({commentStr:t.length>9?t.slice(0,9)+"...":t})}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/pages/poi-list/components/poi-item-desc/index.js'});require("oversea-hotel/pages/poi-list/components/poi-item-desc/index.js");