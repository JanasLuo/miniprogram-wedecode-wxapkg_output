$gwx72_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_15 || [];
function gz$gwx72_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-t l-b coach-container'])
Z([3,'selectedAlternativeCoach'])
Z([3,'alternative-coach-check'])
Z([[2,'?:'],[[7],[3,'checked']],[1,'https://p0.meituan.net/travelcube/3f51db2399dc0bd90c42cf03ef230a441095.png@44w_44h_80q'],[1,'https://p0.meituan.net/travelcube/f34ab083edc2d70489da23314d807869890.png@45w_44h_80q']])
Z([[2,'!'],[[7],[3,'checked']]])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_15=true;
var x=['./bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_15_1()
var x7F=_n('view')
_rz(z,x7F,'class',0,e,s,gg)
var c0F=_mz(z,'image',['bindtap',1,'class',1,'src',2],[],e,s,gg)
_(x7F,c0F)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,4,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,5,e,s,gg)){f9F.wxVkey=1
}
o8F.wxXCkey=1
f9F.wxXCkey=1
_(r,x7F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'] = [$gwx72_XC_15, './bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'] = $gwx72_XC_15( './bus-miniprogram/pages/buy/components/alternative-coach/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/alternative-coach/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/alternative-coach/index.js";define("bus-miniprogram/pages/buy/components/alternative-coach/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{alternativeSchedule:{type:Object,observer:function(){this.initData()}}},data:{prevStr:"",timeStr:"",postStr:"",checked:!1},lifetimes:{ready:function(){this.initData()}},methods:{initData:function(){var t=new RegExp("(".concat(this.data.alternativeSchedule&&this.data.alternativeSchedule.titleReplaceText,")"),"g"),e=this.data.alternativeSchedule&&this.data.alternativeSchedule.title&&this.data.alternativeSchedule.title.split(t)||[];this.setData({prevStr:e[0]||"",timeStr:e[1]||"",postStr:e[2]||""})},selectedAlternativeCoach:function(){this.setData({checked:!this.data.checked}),this.triggerEvent("selectedAlternativeCoach",this.data.checked)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/alternative-coach/index.js'});require("bus-miniprogram/pages/buy/components/alternative-coach/index.js");