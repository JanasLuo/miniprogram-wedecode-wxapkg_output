$gwx36_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_41 || [];
function gz$gwx36_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'spockMarkerTipData']])
Z([3,'spock-bike-info'])
Z([3,'battery-img'])
Z([[2,'&&'],[[7],[3,'spockMarkerTipData']],[[6],[[7],[3,'spockMarkerTipData']],[3,'batteryPowerIconUrl']]])
Z([[2,'&&'],[[7],[3,'spockMarkerTipData']],[[6],[[7],[3,'spockMarkerTipData']],[3,'buttons']]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_41=true;
var x=['./mobike/components/spock-bike-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_41_1()
var oDFB=_v()
_(r,oDFB)
if(_oz(z,0,e,s,gg)){oDFB.wxVkey=1
var lEFB=_n('view')
_rz(z,lEFB,'class',1,e,s,gg)
var tGFB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(lEFB,tGFB)
var aFFB=_v()
_(lEFB,aFFB)
if(_oz(z,4,e,s,gg)){aFFB.wxVkey=1
}
aFFB.wxXCkey=1
_(oDFB,lEFB)
}
oDFB.wxXCkey=1
oDFB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/components/spock-bike-info/index.wxml'] = [$gwx36_XC_41, './mobike/components/spock-bike-info/index.wxml'];else __wxAppCode__['mobike/components/spock-bike-info/index.wxml'] = $gwx36_XC_41( './mobike/components/spock-bike-info/index.wxml' );
	;__wxRoute = "mobike/components/spock-bike-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/components/spock-bike-info/index.js";define("mobike/components/spock-bike-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/main");require("../../app"),(0,e.MComponent)({options:{},properties:{spockMarkerTipData:{type:Object,value:{},observer:function(t){var r,i,a,p,s;t&&(r=t.tips,i=t.distanceTipsText,p=void 0===(a=t.batteryPowerPercentage)?0:a,r=(0,e.richTextParser)(r&&r.replace(/'/g,'"')||""),i=(0,e.richTextParser)(i&&i.replace(/'/g,'"')||""),s=p+"%",this.setData({tips:r,distanceTipsText:i,powerPercent:s}))}},isRingSuccess:{type:Boolean,value:!1}},methods:{spockCoverTipClick:function(e){var t=e&&e.currentTarget.dataset.type;this.triggerEvent("spockCoverTipClick",{type:t,spockMarkerTipData:this.properties.spockMarkerTipData})}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobike/components/spock-bike-info/index.js'});require("mobike/components/spock-bike-info/index.js");