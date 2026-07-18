$gwx29_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_41 || [];
function gz$gwx29_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'normalTexts']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'index']],[1,0]],[[7],[3,'highlightText']]])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_41=true;
var x=['./zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_41_1()
var tGG=_v()
_(r,tGG)
var eHG=function(oJG,bIG,xKG,gg){
var fMG=_v()
_(xKG,fMG)
if(_oz(z,1,oJG,bIG,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(xKG,cNG)
if(_oz(z,2,oJG,bIG,gg)){cNG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
return xKG
}
tGG.wxXCkey=2
_2z(z,0,eHG,e,s,gg,tGG,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.wxml'] = [$gwx29_XC_41, './zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.wxml'];else __wxAppCode__['zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.wxml'] = $gwx29_XC_41( './zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.wxml' );
	;__wxRoute = "zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.js";define("zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@mtfe/weapp-privacy-api/index.js").default;Component(t.__bridge.reactCompHelper({properties:{searchWords:{type:Array,value:[]},textToHighlight:{type:String,value:""}},observers:{"searchWords, textToHighlight":function(t,e){this.updateText(t,e)}},data:{normalTexts:[],highlightText:""},methods:{updateText:function(t,e){void 0===e&&(e="");var a=t&&t[0];if(a){var i=e.split(a);this.setData({normalTexts:i,highlightText:a})}else this.setData({normalTexts:[e]})}}}));
},{isPage:false,isComponent:true,currentFile:'zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.js'});require("zhenguo/npm/@malita/sanar-react-native-highlight-text/src/HighlightText/index.js");