$gwx14_XC_139=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_139 || [];
function gz$gwx14_XC_139_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'num-limit'])
Z([[7],[3,'showLimit']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isSelectedPre']]],[[7],[3,'showLimit']]],[[7],[3,'remainingStock']]],[[2,'!='],[[7],[3,'remainingStock']],[1,'null']]],[[2,'>'],[[7],[3,'maxBuyLimitPerOrder']],[[7],[3,'remainingStock']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_139=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_139=true;
var x=['./pages/showsubs/ticket-level/components/number-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_139_1()
var fIXB=_n('view')
_rz(z,fIXB,'class',0,e,s,gg)
var cJXB=_v()
_(fIXB,cJXB)
if(_oz(z,1,e,s,gg)){cJXB.wxVkey=1
}
var hKXB=_v()
_(fIXB,hKXB)
if(_oz(z,2,e,s,gg)){hKXB.wxVkey=1
}
cJXB.wxXCkey=1
hKXB.wxXCkey=1
_(r,fIXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_139";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_139();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/ticket-level/components/number-bar/index.wxml'] = [$gwx14_XC_139, './pages/showsubs/ticket-level/components/number-bar/index.wxml'];else __wxAppCode__['pages/showsubs/ticket-level/components/number-bar/index.wxml'] = $gwx14_XC_139( './pages/showsubs/ticket-level/components/number-bar/index.wxml' );
	;__wxRoute = "pages/showsubs/ticket-level/components/number-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/ticket-level/components/number-bar/index.js";define("pages/showsubs/ticket-level/components/number-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp();Component({properties:{buyNum:{type:Number,value:0},minBuyLimit:{type:Number,value:0},maxBuyLimit:{type:Number,value:0},maxBuyLimitPerOrder:{type:Number,value:0},remainingStock:{type:null,value:0},showLimit:{type:Boolean,value:!0},isSelectedPre:{type:Boolean,value:!1}},observers:{buyNum:function(t){this.setData({ticketNumber:t})}},data:{ticketNumber:0},methods:{reduceTicketNumber:function(){this.data.ticketNumber<=this.data.minBuyLimit?wx.showToast({icon:"none",title:"不可以再减少啦~",duration:2e3}):this.triggerEvent("changeBuyNumber",this.data.ticketNumber-1)},addTicketNumber:function(){this.data.ticketNumber>=(this.data.isSelectedPre?this.data.maxBuyLimitPerOrder:this.data.maxBuyLimit)?wx.showToast({icon:"none",title:"不可以再增加啦~",duration:2e3}):this.triggerEvent("changeBuyNumber",this.data.ticketNumber+1)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/ticket-level/components/number-bar/index.js'});require("pages/showsubs/ticket-level/components/number-bar/index.js");