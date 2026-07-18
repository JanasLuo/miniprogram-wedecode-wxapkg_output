$gwx65_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_46 || [];
function gz$gwx65_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hidden']])
Z([3,'dotIndex'])
Z([[7],[3,'dotArray']])
Z([3,'unique'])
Z([[2,'&&'],[[7],[3,'dotArray']],[[2,'>'],[[6],[[7],[3,'dotArray']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_46=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_46_1()
var oFT=_v()
_(r,oFT)
if(_oz(z,0,e,s,gg)){oFT.wxVkey=1
var fGT=_v()
_(oFT,fGT)
var cHT=function(oJT,hIT,cKT,gg){
var lMT=_v()
_(cKT,lMT)
if(_oz(z,4,oJT,hIT,gg)){lMT.wxVkey=1
}
lMT.wxXCkey=1
return cKT
}
fGT.wxXCkey=2
_2z(z,2,cHT,e,s,gg,fGT,'item','dotIndex','unique')
}
oFT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.wxml'] = [$gwx65_XC_46, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.wxml'] = $gwx65_XC_46( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../../../mt-app-adaptor.js").Component)({properties:{index:{type:null,value:0},count:{type:null,value:0},selectedColor:{type:null,value:"yellow"},unselectedColor:{type:null,value:"gray"},styleSheet:{type:null,value:""}},observers:{index:function(e){this.notification(e)}},data:{hidden:"false",dotArray:[]},ready:function(){var e=this,t=new Array(this.properties.count).fill(null).map((function(){return{background:e.properties.unselectedColor}}));t[this.properties.index]&&(t[this.properties.index].background=this.properties.selectedColor),this.setData({dotArray:t})},methods:{notification:function(e){var t=this.properties.dotArray;if(t.length>0){for(var r=0,o=t;r<o.length;r++){var i=o[r];i&&(i.background=this.properties.unselectedColor)}t[e]&&(t[e].background=this.properties.selectedColor),this.setData({dotArray:t})}}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Indicator.js");