$gwx14_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_21 || [];
function gz$gwx14_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'jointDetailInfoVO']])
Z([3,'box-card'])
Z([3,'joint-wrapper'])
Z([[7],[3,'tipsHtmlTxt']])
Z([3,'hanldeUpperLimit'])
Z([3,'handleInputChange'])
Z([[7],[3,'maxBuyNum']])
Z([1,1])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_21=true;
var x=['./pages/showsubs/buy/components/join-ticket-number/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_21_1()
var o0H=_v()
_(r,o0H)
if(_oz(z,0,e,s,gg)){o0H.wxVkey=1
var cAI=_n('view')
_rz(z,cAI,'class',1,e,s,gg)
var oBI=_n('view')
_rz(z,oBI,'class',2,e,s,gg)
var lCI=_v()
_(oBI,lCI)
if(_oz(z,3,e,s,gg)){lCI.wxVkey=1
}
var aDI=_mz(z,'show-stepper',['bind:reach-upper-bounder',4,'bindinput',1,'max',2,'min',3,'value',4],[],e,s,gg)
_(oBI,aDI)
lCI.wxXCkey=1
_(cAI,oBI)
var tEI=_n('slot')
_(cAI,tEI)
_(o0H,cAI)
}
o0H.wxXCkey=1
o0H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/buy/components/join-ticket-number/index.wxml'] = [$gwx14_XC_21, './pages/showsubs/buy/components/join-ticket-number/index.wxml'];else __wxAppCode__['pages/showsubs/buy/components/join-ticket-number/index.wxml'] = $gwx14_XC_21( './pages/showsubs/buy/components/join-ticket-number/index.wxml' );
	;__wxRoute = "pages/showsubs/buy/components/join-ticket-number/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/buy/components/join-ticket-number/index.js";define("pages/showsubs/buy/components/join-ticket-number/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed"),e=getApp();e.MovieComponent({behaviors:[t],properties:{showInfo:{type:Object,value:null,observer:function(){this.getShowJointDetail()}},ticketInfo:{type:Object,value:null},value:{type:Number,value:1},saleType:{type:Number,value:0}},data:{jointDetailInfoVO:null},computed:{maxBuyNum:function(t){var e=t.showInfo,n=t.saleType,r=t.jointDetailInfoVO,i=t.ticketInfo;if(!e||!i)return 0;if(2===n)return Math.min(e.maxBuyLimitPerOrder,i.remainingStock);if(!r)return 0;var o=r.curJointNumber,a=r.upperLimitJointNumber-o;return Math.min(a,e.maxBuyLimitPerOrder||a)},boxTitle:function(t){var e=t.saleType;return e?1===e?"拼场人数":"游玩人数":""},tipsHtmlTxt:function(t){var e=t.showInfo,n=t.saleType,r=t.jointDetailInfoVO,i=t.value,o=t.ticketInfo;if(!r||!e)return"";var a=r.curJointNumber,u=r.upperLimitJointNumber,s=r.lowerLimitJointNumber,f=e.maxBuyLimitPerOrder,c="";if(2===n){var p='<span style="'+c+'">每单限购 '+f+" 份</span>";return o&&o.remainingStock<f&&(p+='<span style="'+(c+="color: #ff913d;")+'">仅剩 '+o.remainingStock+" 份</span>"),p}var l=a+i;return l<s?'<span  style="'+(c+="color: #ff913d;")+'">未达到开场人数</span>，其他玩家可加入':l>=s&&l<u?'已达到开场人数，<span style="'+(c+="color: #ff913d;")+'">订单不可退款</span>，其他玩家可加入':l===u?'已达到最大开场人数，<span style="'+(c+="color: #ff913d;")+'">订单不可退款，其他玩家不可加入</span>':""}},pageLifetimes:{},ready:function(){this.getShowJointDetail()},methods:{getShowJointDetail:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(i,o){try{var a=e[i](o),u=a.value}catch(t){return void n(t)}if(!a.done)return Promise.resolve(u).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(u)}("next")}))}}(regeneratorRuntime.mark((function n(){var r,i,o;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(t.data.showInfo){n.next=2;break}return n.abrupt("return");case 2:return n.next=4,e.request().get("/myshow/ajax/tx/v2/performance/showJoint/"+t.data.showInfo.showId).host("showApi").end().then((function(t){return t.body}));case 4:if(r=n.sent,i=r.code,o=r.data,200===i){n.next=9;break}return n.abrupt("return");case 9:1===t.data.saleType&&t.triggerEvent("join-txt-change",t.getJoinInfoRichTxt(o.jointDetailInfoVO)),t.setData({jointDetailInfoVO:o.jointDetailInfoVO});case 11:case"end":return n.stop()}}),n,t)})))()},handleInputChange:function(t){this.triggerEvent("input",t.detail)},hanldeUpperLimit:function(){var t=this.data,e=t.showInfo,n=t.saleType,r=t.ticketInfo,i=t.jointDetailInfoVO;if(e&&r){var o=e.maxBuyLimitPerOrder;if(2===n&&o<r.remainingStock&&wx.showToast({title:"本单限购"+o+"份哦~",icon:"none",duration:3e3}),i){var a=i.curJointNumber;o<i.upperLimitJointNumber-a&&wx.showToast({title:"本单限购"+o+"份哦~",icon:"none",duration:3e3})}}},getJoinInfoRichTxt:function(t){if(!t)return"";var e=t.curJointNumber,n=t.upperLimitJointNumber,r=t.lowerLimitJointNumber,i=t.jointStatus;return[0,3].includes(i)?"":e<r?"已加入 "+e+' 人，差<span style="color: #F03D37"> '+(r-e)+" </span>人可开场":e>=r&&e<n?"已加入 "+e+' 人，该场次已拼成，还可加入<span style="color: #F03D37"> '+(n-e)+" </span> 人":""}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/buy/components/join-ticket-number/index.js'});require("pages/showsubs/buy/components/join-ticket-number/index.js");