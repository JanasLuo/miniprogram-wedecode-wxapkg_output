$gwx18_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_31 || [];
function gz$gwx18_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'travel-layer '])
Z([a,[3,'title_bar '],[[2,'?:'],[[2,'=='],[[7],[3,'currentLayer']],[1,'travel']],[1,''],[1,'hide']]])
Z([[2,'!=='],[[7],[3,'from']],[1,'share']])
Z([[7],[3,'showShareGuide']])
Z([a,[3,'picture-layer '],[[2,'?:'],[[2,'=='],[[7],[3,'currentLayer']],[1,'picture']],[1,''],[1,'hide']],[3,' ']])
Z([[2,'&&'],[[7],[3,'imgUrls']],[[6],[[7],[3,'imgUrls']],[3,'length']]])
Z([[7],[3,'imgUrls']])
Z([3,'imgUrls'])
Z([[2,'=='],[[7],[3,'mode']],[1,'modify']])
Z([3,'tapModifyOption'])
Z([3,'modify-option'])
Z([[6],[[7],[3,'item']],[3,'picid']])
Z([[2,'!'],[[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]]])
Z([[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]])
Z([[2,'&&'],[[7],[3,'imgUrls']],[[2,'!'],[[6],[[7],[3,'imgUrls']],[3,'length']]]])
Z(z[3])
Z([3,'bottom-panel'])
Z([[2,'=='],[[7],[3,'mode']],[1,'normal']])
Z(z[9])
Z([[2,'&&'],[[2,'=='],[[7],[3,'mode']],[1,'modify']],[[2,'==='],[[7],[3,'type']],[1,'detail']]])
Z([3,'modal'])
Z([[6],[[7],[3,'content']],[3,'showAbnormalTip']])
Z([3,'closeTip'])
Z([3,'tip'])
Z([3,'当前设备或网络不稳定，导致您的途迹出现偏差'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_31=true;
var x=['./modules/trails/pages/photolib/photolib.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_31_1()
var oHI=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var xII=_n('view')
_rz(z,xII,'class',2,e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,3,e,s,gg)){oJI.wxVkey=1
}
var fKI=_v()
_(xII,fKI)
if(_oz(z,4,e,s,gg)){fKI.wxVkey=1
}
oJI.wxXCkey=1
fKI.wxXCkey=1
_(oHI,xII)
var cLI=_n('view')
_rz(z,cLI,'class',5,e,s,gg)
var hMI=_v()
_(cLI,hMI)
if(_oz(z,6,e,s,gg)){hMI.wxVkey=1
var oPI=_v()
_(hMI,oPI)
var lQI=function(tSI,aRI,eTI,gg){
var oVI=_v()
_(eTI,oVI)
if(_oz(z,9,tSI,aRI,gg)){oVI.wxVkey=1
var xWI=_mz(z,'view',['catchtap',10,'class',1,'data-picid',2],[],tSI,aRI,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,13,tSI,aRI,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(xWI,fYI)
if(_oz(z,14,tSI,aRI,gg)){fYI.wxVkey=1
}
oXI.wxXCkey=1
fYI.wxXCkey=1
_(oVI,xWI)
}
oVI.wxXCkey=1
return eTI
}
oPI.wxXCkey=2
_2z(z,7,lQI,e,s,gg,oPI,'item','index','imgUrls')
}
var oNI=_v()
_(cLI,oNI)
if(_oz(z,15,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(cLI,cOI)
if(_oz(z,16,e,s,gg)){cOI.wxVkey=1
var cZI=_n('view')
_rz(z,cZI,'class',17,e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,18,e,s,gg)){h1I.wxVkey=1
}
var o2I=_v()
_(cZI,o2I)
if(_oz(z,19,e,s,gg)){o2I.wxVkey=1
}
var c3I=_v()
_(cZI,c3I)
if(_oz(z,20,e,s,gg)){c3I.wxVkey=1
}
h1I.wxXCkey=1
o2I.wxXCkey=1
c3I.wxXCkey=1
_(cOI,cZI)
}
hMI.wxXCkey=1
oNI.wxXCkey=1
cOI.wxXCkey=1
_(oHI,cLI)
_(r,oHI)
var o4I=_n('modal')
_rz(z,o4I,'id',21,e,s,gg)
_(r,o4I)
var bGI=_v()
_(r,bGI)
if(_oz(z,22,e,s,gg)){bGI.wxVkey=1
var l5I=_mz(z,'trail-tip',['bind:close-btn-click',23,'class',1,'text',2],[],e,s,gg)
_(bGI,l5I)
}
bGI.wxXCkey=1
bGI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/photolib/photolib.wxml'] = [$gwx18_XC_31, './modules/trails/pages/photolib/photolib.wxml'];else __wxAppCode__['modules/trails/pages/photolib/photolib.wxml'] = $gwx18_XC_31( './modules/trails/pages/photolib/photolib.wxml' );
	;__wxRoute = "modules/trails/pages/photolib/photolib";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/photolib/photolib.js";define("modules/trails/pages/photolib/photolib.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../TrailsDetail"))&&e.__esModule?e:{default:e};a.default.data.currentLayer="picture",Page(a.default);
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/photolib/photolib.js'});require("modules/trails/pages/photolib/photolib.js");