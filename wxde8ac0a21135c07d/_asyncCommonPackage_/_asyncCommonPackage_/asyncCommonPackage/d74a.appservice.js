$gwx42_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_70 || [];
function gz$gwx42_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'simple']])
Z([3,'simple'])
Z([[7],[3,'containerStyle']])
Z([[7],[3,'showMilliSecond']])
Z([[7],[3,'simpleText']])
Z([[2,'!'],[[7],[3,'custom']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_70=true;
var x=['./asyncCommonPackage/d74a.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_70_1()
var lO6=_v()
_(r,lO6)
if(_oz(z,0,e,s,gg)){lO6.wxVkey=1
var aP6=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tQ6=_v()
_(aP6,tQ6)
if(_oz(z,3,e,s,gg)){tQ6.wxVkey=1
}
var eR6=_v()
_(aP6,eR6)
if(_oz(z,4,e,s,gg)){eR6.wxVkey=1
}
tQ6.wxXCkey=1
eR6.wxXCkey=1
_(lO6,aP6)
}
else if(_oz(z,5,e,s,gg)){lO6.wxVkey=2
}
else{lO6.wxVkey=3
var bS6=_n('slot')
_(lO6,bS6)
}
lO6.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/d74a.wxml'] = [$gwx42_XC_70, './asyncCommonPackage/d74a.wxml'];else __wxAppCode__['asyncCommonPackage/d74a.wxml'] = $gwx42_XC_70( './asyncCommonPackage/d74a.wxml' );
	;__wxRoute = "asyncCommonPackage/d74a";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/d74a.js";define("asyncCommonPackage/d74a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,i=require("./_api.js").qw.Component,t=e().yx_req("./1838.js")(e().yx_req("./8e21.js")),n=require("./24f9.js"),s=require("./0273.js"),r=(e().yx_req("./b8a1.js")(i),{hours:"00",minutes:"00",seconds:"00",millisecond:"0",totalHoursFill:"00",simpleDays:0,simpleHours:0,simpleMinutes:0,simpleSeconds:0,totalHours:0,totalMinutes:0,totalSeconds:0});(0,n.defineComponent)({propTypes:null,properties:{endTime:{type:Number,value:0,observer:function(e){this.initTiming(e+2)}},nowTime:{type:Number,value:0},simple:{type:Boolean,value:!1},showTotalHours:{type:Boolean,value:!1},milliStyle:{type:String,value:""},numStyle:{type:String,value:""},symbolStyle:{type:String,value:""},simpleText:{type:String,value:""},simpleTextStyle:{type:String,value:""},showMilliSecond:{type:Boolean,value:!1},custom:{type:Boolean,value:!1},containerStyle:{type:String,value:""},numberStyle:{type:String,value:""},commaSeparator:{type:Boolean,value:!1},fillTotalHours:{type:Boolean,value:!1}},data:{current:(0,t.default)({},r)},lifetimes:{ready:function(){this.remainTime-=1e3},detached:function(){this.clearTimer()}},pageLifetimes:{show:function(){this.isHidden=!1,this.initTiming(this.data.endTime)},hide:function(){this.isHidden=!0,this.clearTimer()}},methods:{setCurrent:function(e){this.data.custom||this.setData({current:e}),this.current=e,this.triggerEvent("updateTime",(0,t.default)({},e,{remainTime:this.remainTime}))},clearTimer:function(){clearInterval(this.timer),this.timer=null},initTiming:function(e){if(this.clearTimer(),!this.isHidden){var i=this.data.nowTime,t=i&&!this.hasUsedNowTime?i:Date.now();this.remainTime=e-t,this.hasUsedNowTime=!0,this.syncTiming(),this.updateTiming()}},syncTiming:function(){if(this.remainTime>2){var e=(0,s.formatTime)(this.remainTime);this.setCurrent(e)}else this.clearTimer(),this.setCurrent((0,t.default)({},r)),this.triggerEvent("countEnd")},updateTiming:function(){var e=this;this.timer=setInterval((function(){e.syncTiming(),e.remainTime-=1e3}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/d74a.js'});require("asyncCommonPackage/d74a.js");