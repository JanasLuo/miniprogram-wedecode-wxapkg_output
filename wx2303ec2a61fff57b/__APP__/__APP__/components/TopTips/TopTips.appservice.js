$gwx_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_28 || [];
function gz$gwx_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'wrapperShow']])
Z([a,[3,'toptips toptips--'],[[7],[3,'type']],[3,' '],[[7],[3,'extClass']],[3,' '],[[2,'?:'],[[7],[3,'innerShow']],[1,'animate-fade-in'],[1,'animate-fade-out']]])
Z([[7],[3,'msg']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_28=true;
var x=['./components/TopTips/TopTips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_28_1()
var lEG=_v()
_(r,lEG)
if(_oz(z,0,e,s,gg)){lEG.wxVkey=1
var aFG=_n('view')
_rz(z,aFG,'class',1,e,s,gg)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,2,e,s,gg)){tGG.wxVkey=1
}
else{tGG.wxVkey=2
var eHG=_n('slot')
_(tGG,eHG)
}
tGG.wxXCkey=1
_(lEG,aFG)
}
lEG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/TopTips/TopTips.wxml'] = [$gwx_XC_28, './components/TopTips/TopTips.wxml'];else __wxAppCode__['components/TopTips/TopTips.wxml'] = $gwx_XC_28( './components/TopTips/TopTips.wxml' );
	;__wxRoute = "components/TopTips/TopTips";__wxRouteBegin = true;__wxAppCurrentFile__="components/TopTips/TopTips.js";define("components/TopTips/TopTips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("miniprogram-computed").behavior;Component({behaviors:[e],properties:{type:{type:String,value:"error"},show:{type:Boolean,value:!1},msg:{type:String,value:""},delay:{type:Number,value:2e3},extClass:{type:String,value:""}},watch:{show:function(e){e?this.showTopTips():this.hideTopTips()}},data:{wrapperShow:!1,innerShow:!1},methods:{showTopTips:function(){var e=this,t=this.data.delay;t&&setTimeout((function(){e.hideTopTips(),e.setData({show:!1},(function(){e.triggerEvent("hide",{},{})}))}),t),this.setData({wrapperShow:!0,innerShow:!0})},hideTopTips:function(){var e=this;this.data.innerShow&&(this.setData({innerShow:!1}),setTimeout((function(){return e.setData({wrapperShow:!1})}),300))}}});
},{isPage:false,isComponent:true,currentFile:'components/TopTips/TopTips.js'});require("components/TopTips/TopTips.js");