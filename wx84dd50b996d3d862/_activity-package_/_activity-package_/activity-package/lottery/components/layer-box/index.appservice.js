$gwx2_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_31 || [];
function gz$gwx2_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tapNone'])
Z([3,'layer-box'])
Z([3,'layer__content'])
Z([[7],[3,'layerTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_31=true;
var x=['./activity-package/lottery/components/layer-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_31_1()
var oRF=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',2,e,s,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,3,e,s,gg)){oTF.wxVkey=1
}
var fUF=_n('slot')
_(xSF,fUF)
oTF.wxXCkey=1
_(oRF,xSF)
_(r,oRF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/components/layer-box/index.wxml'] = [$gwx2_XC_31, './activity-package/lottery/components/layer-box/index.wxml'];else __wxAppCode__['activity-package/lottery/components/layer-box/index.wxml'] = $gwx2_XC_31( './activity-package/lottery/components/layer-box/index.wxml' );
	;__wxRoute = "activity-package/lottery/components/layer-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/components/layer-box/index.js";define("activity-package/lottery/components/layer-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../utils/helper.js");Component({options:{multipleSlots:!0},properties:{typeId:{type:Number,value:0},layerTitle:{type:String,value:""},disableTitle:{type:Boolean,value:!1}},data:{},lifetimes:{attached:function(){getApp().ah_stat().Event.stat("evt","show","quickapp_follow_window_show",{typeid:this.data.typeId})}},methods:{closeLayer:function(){this.triggerEvent("close")},tapNone:function(){}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/lottery/components/layer-box/index.js'});require("activity-package/lottery/components/layer-box/index.js");