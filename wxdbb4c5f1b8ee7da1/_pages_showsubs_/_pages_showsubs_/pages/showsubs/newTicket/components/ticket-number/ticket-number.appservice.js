$gwx14_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_78 || [];
function gz$gwx14_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ticket-number'])
Z([[2,'!'],[[7],[3,'needLimitByTicket']]])
Z([[2,'&&'],[[7],[3,'remainingStock']],[[2,'!=='],[[7],[3,'remainingStock']],[1,'null']]])
Z([[2,'!'],[[7],[3,'isGroup']]])
Z([[7],[3,'isGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_78=true;
var x=['./pages/showsubs/newTicket/components/ticket-number/ticket-number.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_78_1()
var tU2=_n('view')
_rz(z,tU2,'class',0,e,s,gg)
var eV2=_v()
_(tU2,eV2)
if(_oz(z,1,e,s,gg)){eV2.wxVkey=1
var xY2=_v()
_(eV2,xY2)
if(_oz(z,2,e,s,gg)){xY2.wxVkey=1
}
xY2.wxXCkey=1
}
var bW2=_v()
_(tU2,bW2)
if(_oz(z,3,e,s,gg)){bW2.wxVkey=1
}
var oX2=_v()
_(tU2,oX2)
if(_oz(z,4,e,s,gg)){oX2.wxVkey=1
}
eV2.wxXCkey=1
bW2.wxXCkey=1
oX2.wxXCkey=1
_(r,tU2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/newTicket/components/ticket-number/ticket-number.wxml'] = [$gwx14_XC_78, './pages/showsubs/newTicket/components/ticket-number/ticket-number.wxml'];else __wxAppCode__['pages/showsubs/newTicket/components/ticket-number/ticket-number.wxml'] = $gwx14_XC_78( './pages/showsubs/newTicket/components/ticket-number/ticket-number.wxml' );
	;__wxRoute = "pages/showsubs/newTicket/components/ticket-number/ticket-number";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/newTicket/components/ticket-number/ticket-number.js";define("pages/showsubs/newTicket/components/ticket-number/ticket-number.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp();Component({properties:{maxBuyLimit:{type:Number,value:0},minBuyLimit:{type:Number,value:0},ticketNumber:{type:Number,value:0},maxBuyLimitPerOrder:{type:Number,value:0},remainingStock:{type:String,value:"0"},isGroup:{type:Boolean},needLimitByTicket:{type:Boolean}},data:{},ready:function(){},detached:function(){},methods:{handleChange:function(t){var e=t.currentTarget.id,i=t.detail.value,n=this.data,r=n.maxBuyLimit;i<=n.minBuyLimit?this.triggerEvent("infoEvent",{msg:"不可以再减少啦~"}):i>=r?this.triggerEvent("infoEvent",{msg:"不可以再增加啦~"}):this.setData(function(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}({},e,i))},reduceTicketNumber:function(t){var e=this,i=this.data,n=i.ticketNumber,r=i.minBuyLimit,a=i.needLimitByTicket;n<=r||a?this.triggerEvent("infoEvent",{msg:"不可以再减少啦~"}):this.setData({ticketNumber:n-1},(function(){e.triggerEvent("changeNumberEvent",{ticketNumber:e.data.ticketNumber})}))},addTicketNumber:function(t){var e=this,i=this.data,n=i.ticketNumber,r=i.maxBuyLimit,a=i.needLimitByTicket;n>=r||a?this.triggerEvent("infoEvent",{msg:"不可以再增加啦~"}):this.setData({ticketNumber:n+1},(function(){e.triggerEvent("changeNumberEvent",{ticketNumber:e.data.ticketNumber})}))},inputBlurEvent:function(t){var e=t.detail.value,i=this.data,n=i.ticketNumber,r=i.maxBuyLimit,a=i.minBuyLimit;parseInt(e,10)?(e>=r||e<=a)&&this.setData({ticketNumber:n}):this.setData({ticketNumber:1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/newTicket/components/ticket-number/ticket-number.js'});require("pages/showsubs/newTicket/components/ticket-number/ticket-number.js");