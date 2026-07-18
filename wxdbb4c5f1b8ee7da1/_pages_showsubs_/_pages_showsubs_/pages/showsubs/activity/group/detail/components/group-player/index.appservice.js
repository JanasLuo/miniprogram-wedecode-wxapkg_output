$gwx14_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_4 || [];
function gz$gwx14_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_4=true;
var x=['./pages/showsubs/activity/group/detail/components/group-player/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_4_1()
var e2=_n('slot')
_rz(z,e2,'name',0,e,s,gg)
_(r,e2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/activity/group/detail/components/group-player/index.wxml'] = [$gwx14_XC_4, './pages/showsubs/activity/group/detail/components/group-player/index.wxml'];else __wxAppCode__['pages/showsubs/activity/group/detail/components/group-player/index.wxml'] = $gwx14_XC_4( './pages/showsubs/activity/group/detail/components/group-player/index.wxml' );
	;__wxRoute = "pages/showsubs/activity/group/detail/components/group-player/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/activity/group/detail/components/group-player/index.js";define("pages/showsubs/activity/group/detail/components/group-player/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var s=arguments[e];for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&(t[i]=s[i])}return t},e=require("../../scripts/time");Component({options:{multipleSlots:!0},properties:{avatar:{type:String,value:""},name:{type:String,value:""},left:{type:Number,value:0},time:{type:Number,value:0},ms:{type:Number,value:0}},data:{leftDays:"",leftHours:"",leftMinutes:"",leftSeconds:""},methods:t({},e,{getLeftTime:function(){var t=this.data.time,e=this.data.ms,s=t-((new Date).getTime()-e);return s<0?0:s},fomatLeftTime:function(t){return{allHours:t/1e3/60/60,leftDays:parseInt(t/1e3/60/60/24,10).toString(),leftHours:this._pad(parseInt(t/1e3/60/60%24,10)),leftMinutes:this._pad(parseInt(t/1e3/60%60,10)),leftSeconds:this._pad(parseInt(t/1e3%60,10))}},formatAndSetLeftTime:function(t){var e=this.fomatLeftTime(t),s=e.leftDays,i=e.leftHours,a=e.leftMinutes,n=e.leftSeconds;this.setData({leftDays:s,leftHours:i,leftMinutes:a,leftSeconds:n})},setToFinishStatus:function(){this.setData({leftDays:"0",leftHours:"00",leftMinutes:"00",leftSeconds:"00"})}}),attached:function(){var t=this,e=this.getLeftTime();if(e>0){this.formatAndSetLeftTime(e);var s=setInterval((function(){var e=t.getLeftTime();e>0?t.formatAndSetLeftTime(e):(clearInterval(t.interval),t.setToFinishStatus(),t.triggerEvent("end"))}),1e3);this.interval=s}else this.setToFinishStatus(),this.triggerEvent("end")},deattched:function(){this.interval&&clearInterval(this.interval)}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/activity/group/detail/components/group-player/index.js'});require("pages/showsubs/activity/group/detail/components/group-player/index.js");