$gwx35_XC_136=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_136 || [];
function gz$gwx35_XC_136_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_136_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_136_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_136_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'shelvesInfo']])
Z(z[0])
Z([[2,'&&'],[[7],[3,'shelvesInfo']],[[6],[[7],[3,'shelvesInfo']],[3,'length']]])
Z([3,'clickGoToPoi'])
Z([[7],[3,'index']])
Z([1,true])
Z([[7],[3,'isShowPoiComment']])
Z([[7],[3,'item']])
Z([1,450])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_136_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_136_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_136=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_136=true;
var x=['./hotel/pages/home/components/shelves/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_136_1()
var hGNB=_v()
_(r,hGNB)
var oHNB=function(oJNB,cINB,lKNB,gg){
var tMNB=_v()
_(lKNB,tMNB)
if(_oz(z,4,oJNB,cINB,gg)){tMNB.wxVkey=1
var eNNB=_mz(z,'poi',['bind:clickGoToPoi',5,'index',1,'isHourRoom',2,'isShowPoiComment',3,'poi',4,'titleWidth',5],[],oJNB,cINB,gg)
_(tMNB,eNNB)
}
tMNB.wxXCkey=1
tMNB.wxXCkey=3
return lKNB
}
hGNB.wxXCkey=4
_2z(z,2,oHNB,e,s,gg,hGNB,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_136";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_136();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/home/components/shelves/index.wxml'] = [$gwx35_XC_136, './hotel/pages/home/components/shelves/index.wxml'];else __wxAppCode__['hotel/pages/home/components/shelves/index.wxml'] = $gwx35_XC_136( './hotel/pages/home/components/shelves/index.wxml' );
	;__wxRoute = "hotel/pages/home/components/shelves/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/home/components/shelves/index.js";define("hotel/pages/home/components/shelves/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{shelvesInfo:{type:Array,value:[]},isShowPoiComment:{type:Boolean,value:!1}},methods:{clickGoToPoi:function(o){this.triggerEvent("clickGoToPoi",o.detail)}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/home/components/shelves/index.js'});require("hotel/pages/home/components/shelves/index.js");