$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'text']])
Z([[7],[3,'showQuestion']])
Z([3,'bottom'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./package2/components/rankings/dataOrigin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
var xIB=_v()
_(oHB,xIB)
if(_oz(z,1,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
}
var oJB=_mz(z,'pop-up',['position',2,'show',1],[],e,s,gg)
_(r,oJB)
oHB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/dataOrigin/index.wxml'] = [$gwx6_XC_6, './package2/components/rankings/dataOrigin/index.wxml'];else __wxAppCode__['package2/components/rankings/dataOrigin/index.wxml'] = $gwx6_XC_6( './package2/components/rankings/dataOrigin/index.wxml' );
	;__wxRoute = "package2/components/rankings/dataOrigin/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/dataOrigin/index.js";define("package2/components/rankings/dataOrigin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../requests/request.js"))&&t.__esModule?t:{default:t};Component({properties:{text:{type:String,value:""},typeid:{type:String,value:""},showQuestion:{type:Boolean,value:!1},issale:{type:Number,value:1},showsalebtn:{type:Number}},data:{show:!1,list:[]},methods:{questionTap:function(){this.getList()},closeTap:function(){this.setData({show:!1})},getList:function(){var t=this;e.default.getRankTipcontent({data:{typeid:this.data.typeid,model:1,pm:1,pluginversion:"11.58.5"}}).then((function(e){0==e.returncode&&t.setData({show:!0,list:e.result.list})}))},getSmartRankRule:function(){var t=this;e.default.getSmartRankRule().then((function(e){0==e.returncode&&t.setData({list:e.result})}))},checkItemChange:function(){this.triggerEvent("switchChange")}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/dataOrigin/index.js'});require("package2/components/rankings/dataOrigin/index.js");