$gwx3_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_14 || [];
function gz$gwx3_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,'interestFocus'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_14=true;
var x=['./view/calculator/components/loan-options/loan-options.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_14_1()
var hIF=_v()
_(r,hIF)
if(_oz(z,0,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/loan-options/loan-options.wxml'] = [$gwx3_XC_14, './view/calculator/components/loan-options/loan-options.wxml'];else __wxAppCode__['view/calculator/components/loan-options/loan-options.wxml'] = $gwx3_XC_14( './view/calculator/components/loan-options/loan-options.wxml' );
	;__wxRoute = "view/calculator/components/loan-options/loan-options";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/loan-options/loan-options.js";define("view/calculator/components/loan-options/loan-options.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({data:{scaleList:["30","40","50","60"],actionSheetList:["0%","10%","20%","30%","40%","50%","60%","70%","80%","90%","100%"],repaymentperiodListNow:[12,24,36,48,60],scaleChannelIndex:0,monthChannelIndex:2,interestNumber:"",lastInterestNumber:"",interestFocus:!1,currentScale:"30",currentMonth:0,firstShow:1,interestNumberSelected:!1},properties:{loanData:{type:Object},costResult:Object,repaymentperiodList:{type:Object,observer:"onRepaymentperiodList"},paymentList:Object},lifetimes:{attached:function(){console.log(this.data.loanData,"---this.data.loanData"),this.data.loanData&&this.setData(e({},this.data.loanData));var t=getCurrentPages();this.$page=t[t.length-1]}},methods:{onRepaymentperiodList:function(e){var t=this.data,a=t.monthChannelIndex,n=t.firstShow;e&&1===n&&(this.setData({interestNumber:100*e[a].value,firstShow:this.data.firstShow+1}),console.log(this.data.interestNumber,"----贷款利率初始值"))},switchScalesChannelClick:function(e){var t=this,a=e.currentTarget.dataset,n=a.current,r=a.scale,s=this.data,i=s.scaleChannelIndex,l=s.monthChannelIndex,c=s.interestNumber;i!==parseInt(n)&&this.setData({scaleChannelIndex:n,currentScale:r},(function(){t.triggerEvent("change",{key:"paymentValue",value:t.data.currentScale.replace("%","")/100,idx:n,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:n,monthChannelIndex:l,interestNumber:c,currentScale:r,interestNumberSelected:t.data.interestNumberSelected}})}))},switchMonthChannelClick:function(e){var t=this,a=e.currentTarget.dataset,n=a.current,r=a.month,s=this.data,i=s.monthChannelIndex,l=s.scaleChannelIndex,c=s.interestNumber,d=s.currentScale;i!==parseInt(n)&&this.setData({monthChannelIndex:n},(function(){t.triggerEvent("change",{key:"repaymentperiodValue",value:parseInt(r),idx:n,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:l,monthChannelIndex:n,interestNumber:c,currentScale:d,interestNumberSelected:t.data.interestNumberSelected}})}))},handleTapInput:function(){this.setData({interestFocus:!1})},onInputInterest:function(e){var t=this,a=e.detail.value,n=this.data,r=n.monthChannelIndex,s=n.scaleChannelIndex,i=n.currentScale;this.setData({interestNumber:a.trim(),lastInputValue:this.data.interestNumber,interestNumberSelected:!0},(function(){var e=new RegExp(/^\d*\.{0,1}\d{0,4}$/);if(new RegExp(/^(0[0-9]{1,})$/).test(a))t.setData({interestNumber:"00"==a?"":a.substr(1)});else{if(a>10||!e.test(a))return t.setData({interestNumber:t.data.lastInputValue}),void wx.showToast({icon:"none",title:"输入不正确"});var n=100*t.data.repaymentperiodList[r].value;t.triggerEvent("change",{key:"repaymentperiodRate",value:t.data.interestNumber||n,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:s,monthChannelIndex:r,interestNumber:t.data.interestNumber,currentScale:i,interestNumberSelected:t.data.interestNumberSelected}})}}))},handleMore:function(){this.$page.setData({sheetShow:!0})},handleCloseSheet:function(){this.$page.setData({sheetShow:!1})},handleSheet:function(e){var t=this,a=e.detail.index,n=this.data,r=n.monthChannelIndex,s=n.interestNumber,i=this.data.actionSheetList[a],l=this.data.scaleList.indexOf(i.replace("%",""));this.setData({currentScale:i.replace("%",""),scaleChannelIndex:l},(function(){t.triggerEvent("change",{key:"paymentValue",value:t.data.currentScale.replace("%","")/100,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:l,monthChannelIndex:r,interestNumber:s,currentScale:t.data.currentScale,interestNumberSelected:t.data.interestNumberSelected}})}))},onFocusInterest:function(){this.setData({interestNumber:"",lastInterestNumber:this.data.interestNumber})},onBlurInterest:function(){var e=this.data,t=e.interestNumber,a=e.lastInterestNumber;this.setData({interestNumber:t||a})}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/loan-options/loan-options.js'});require("view/calculator/components/loan-options/loan-options.js");