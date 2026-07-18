$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'cardData']],[3,'currentShow']],[1,'3']])
Z([[2,'==='],[[6],[[7],[3,'cardData']],[3,'currentShow']],[1,'2']])
Z([[2,'==='],[[6],[[7],[3,'cardData']],[3,'currentShow']],[1,'5']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./modules/car/components/handcart-card/handcart-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var xGK=_v()
_(r,xGK)
if(_oz(z,0,e,s,gg)){xGK.wxVkey=1
}
var oHK=_v()
_(r,oHK)
if(_oz(z,1,e,s,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(r,fIK)
if(_oz(z,2,e,s,gg)){fIK.wxVkey=1
}
xGK.wxXCkey=1
oHK.wxXCkey=1
fIK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/handcart-card/handcart-card.wxml'] = [$gwx_XC_26, './modules/car/components/handcart-card/handcart-card.wxml'];else __wxAppCode__['modules/car/components/handcart-card/handcart-card.wxml'] = $gwx_XC_26( './modules/car/components/handcart-card/handcart-card.wxml' );
	;__wxRoute = "modules/car/components/handcart-card/handcart-card";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/handcart-card/handcart-card.js";define("modules/car/components/handcart-card/handcart-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/screenTypeHelper");Component({properties:{currentStepIndex:Number,currentImageIndex:Number,cardData:{type:Object,value:{currentShow:"2"}},UNKNOWN:{type:Number,value:t.UNKNOWN},VERTICAL:{type:Number,value:t.VERTICAL},BIG:{type:Number,value:t.BIG},HORIZONTAL:{type:Number,value:t.HORIZONTAL}},data:{inter:"",isDaZhongGP:(0,t.isDaZhongGPScreenType)()},methods:{startInter:function(){var t=this;this.data.inter=setInterval((function(){var e=t.data.currentStepIndex,r=t.data.currentImageIndex;console.log("setInterval 每过".concat(3e3,"毫秒执行一次任务 currentImageIndex = ").concat(r,", currentStepIndex = ").concat(e)),(r+=1)%2==0&&(e+=1),e>2&&(e=0,r=0),t.setData({currentStepIndex:e,currentImageIndex:r})}),3e3)},stopInter:function(){clearInterval(this.data.inter)},stopAndResetInter:function(){var t=this;this.setData({currentStepIndex:0,currentImageIndex:0},(function(){t.stopInter()}))},restartInter:function(){var t=this;console.log("card parseScreenTypeData :".concat(this.data.cardData.currentShow)),this.setData({currentStepIndex:0,currentImageIndex:0},(function(){t.stopInter(),t.startInter()}))},switchTab:function(t){var e=this;console.log("switchTab: ",JSON.stringify(t.currentTarget)),t.currentTarget.id!=this.data.currentStepIndex&&this.setData({currentStepIndex:t.currentTarget.id,currentImageIndex:2*t.currentTarget.id},(function(){e.stopInter(),e.startInter()}))}},tmsAutoReport:!0,tmsReportEvents:[{name:"switchTab",type:"bind:tap"}],tmsComponentName:"handcart-card"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/handcart-card/handcart-card.js'});require("modules/car/components/handcart-card/handcart-card.js");