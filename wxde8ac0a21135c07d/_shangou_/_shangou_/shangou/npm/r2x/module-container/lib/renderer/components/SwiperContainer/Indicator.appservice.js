$gwx56_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_91 || [];
function gz$gwx56_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hidden']])
Z([3,'dotIndex'])
Z([[7],[3,'dotArray']])
Z([3,'unique'])
Z([[2,'&&'],[[7],[3,'dotArray']],[[2,'>'],[[6],[[7],[3,'dotArray']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_91=true;
var x=['./shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_91_1()
var eFAB=_v()
_(r,eFAB)
if(_oz(z,0,e,s,gg)){eFAB.wxVkey=1
var bGAB=_v()
_(eFAB,bGAB)
var oHAB=function(oJAB,xIAB,fKAB,gg){
var hMAB=_v()
_(fKAB,hMAB)
if(_oz(z,4,oJAB,xIAB,gg)){hMAB.wxVkey=1
}
hMAB.wxXCkey=1
return fKAB
}
bGAB.wxXCkey=2
_2z(z,2,oHAB,e,s,gg,bGAB,'item','dotIndex','unique')
}
eFAB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.wxml'] = [$gwx56_XC_91, './shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.wxml'];else __wxAppCode__['shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.wxml'] = $gwx56_XC_91( './shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.wxml' );
	;__wxRoute = "shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.js";define("shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{index:{type:null,value:0},count:{type:null,value:0},selectedColor:{type:null,value:"yellow"},unselectedColor:{type:null,value:"gray"},styleSheet:{type:null,value:""}},observers:{index:function(e){this.notification(e)}},data:{hidden:"false",dotArray:[]},ready:function(){var e=this,t=new Array(this.properties.count).fill(null).map((function(){return{background:e.properties.unselectedColor}}));t[this.properties.index]&&(t[this.properties.index].background=this.properties.selectedColor),this.setData({dotArray:t})},methods:{notification:function(e){var t=this.properties.dotArray;if(t.length>0){for(var r=0,o=t;r<o.length;r++){var i=o[r];i&&(i.background=this.properties.unselectedColor)}t[e]&&(t[e].background=this.properties.selectedColor),this.setData({dotArray:t})}}}});
},{isPage:false,isComponent:true,currentFile:'shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.js'});require("shangou/npm/r2x/module-container/lib/renderer/components/SwiperContainer/Indicator.js");