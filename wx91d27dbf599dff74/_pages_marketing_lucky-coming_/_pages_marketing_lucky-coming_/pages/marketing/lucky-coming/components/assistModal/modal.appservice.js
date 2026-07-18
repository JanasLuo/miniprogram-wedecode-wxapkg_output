$gwx73_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_0 || [];
function gz$gwx73_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'otherPrize'])
Z([3,'result-card other-reward'])
Z([[7],[3,'couponQuota']])
Z([[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]])
Z([[7],[3,'showChange']])
Z([[7],[3,'display']])
Z([3,'moverMask'])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([[2,'=='],[[7],[3,'type']],[1,'0']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'1']],[[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,1]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'1']],[[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,2]]])
Z([[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,2]])
Z([[9],[[9],[[10],[[7],[3,'rewardInfo']]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[[7],[3,'skuGroupNum']]]]],[[8],'skuList',[[7],[3,'skuGroup']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_0=true;
var x=['./pages/marketing/lucky-coming/components/assistModal/modal.wxml'];d_[x[0]]={}
d_[x[0]]["otherPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_0_1()
var b=x[0]+':otherPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/assistModal/modal.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catch:touchmove',6,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,10,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
var cI=_oz(z,13,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],54,30)
}
hG.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/assistModal/modal.wxml'] = [$gwx73_XC_0, './pages/marketing/lucky-coming/components/assistModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/assistModal/modal.wxml'] = $gwx73_XC_0( './pages/marketing/lucky-coming/components/assistModal/modal.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/assistModal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/assistModal/modal.js";define("pages/marketing/lucky-coming/components/assistModal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},t=require("../../../../../bases/component.js"),o=require("../../utils/log.js"),a=require("../../utils/api.js");new t.JDComponent({properties:{show:{type:Boolean,value:!1},type:{type:String,value:""},itemId:{type:String,value:""},channel:{type:String,value:""}},behaviors:[],data:{display:!1,enter:!1,rewardInfo:{},itemList:[],skuGroup:[],skuGroupIdx:0,skuGroupNum:6},observers:{show:function(e){var t=this;this.setData({display:!1,enter:!1});var a=this.properties.type,i=this.data.rewardInfo;e?("0"===a&&o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_HelpPopupExpo"}),"1"===a&&o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_HelpEnvelopePopupExpo",eparam:{rewardType:i.rewardType}}),this.setData({display:!0,enter:!0}),"1"==a&&1===i.rewardType&&setTimeout(function(){t.closePanel()},3e3)):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{moverMask:function(){return!1},goAssist:function(){var t=this;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpPopup"});var i=this.properties,s=i.itemId,r=i.channel;this.setData({enter:!1}),(0,a.requestDataBySign)("bocai_doAssist",{itemId:s,channel:r},{method:"POST"}).then(function(o){console.log("------------doAssist",o);var a=o.code,i=o.subCode,s=o.data;if(0===a&&0===i){var r=t.data.skuGroupNum;t.setData(e({},s,{skuGroup:(s.itemList||[]).slice(0,r)})),t.triggerEvent("setAssistModal",{showAssistModal:!0,assistType:"1"})}else wx.showToast({icon:"none",title:135===i?"助力异常，请稍后再试":"助力失败，请稍后再试",duration:3e3,complete:function(){getApp().event.emit("marketing:luckyComing:autoDialog")}})}).catch(function(e){console.log("err bocai_doAssist",e),wx.showToast({icon:"none",title:"助力失败，请稍后再试",duration:3e3,complete:function(){getApp().event.emit("marketing:luckyComing:autoDialog")}})})},closePanel:(0,a.throttle)(function(){getApp().event.emit("marketing:luckyComing:autoDialog"),"1"==this.properties.type&&o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpEnvelopePopup",eparam:{rewardType:1}}),this.setData({enter:!1})}),onTransitionend:function(e){this.data.enter||this.setData({display:!1})},closeModal:function(){getApp().event.emit("marketing:luckyComing:autoDialog"),this.setData({enter:!1,display:!1})},changeSkuGroup:function(){var e=this.data,t=e.skuGroupIdx,a=e.skuGroupNum,i=e.itemList;(t+1)*a>=i.length?this.setData({skuGroup:i.slice(0,a),skuGroupIdx:0}):this.setData({skuGroup:i.slice((t+1)*a,(t+2)*a),skuGroupIdx:t+1}),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpPopupchangebutton"})},gotoGoods:(0,a.throttle)(function(e){var t=e.currentTarget.dataset.skuid;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpEnvelopeProduct",eparam:{skuid:t}}),this.setData({enter:!1,display:!1}),this.triggerEvent("setAssistModal",{showAssistModal:!1}),this.$goto("/pages/pay/index/index?sku="+t+"&num=1")}),gotoReward:(0,a.throttle)(function(e){var t=this.data.rewardInfo;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpEnvelopePopup",eparam:{rewardType:2}}),this.setData({enter:!1,display:!1}),this.triggerEvent("setAssistModal",{showAssistModal:!1}),this.$goto(t.jumpUrl)})}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/assistModal/modal.js'});require("pages/marketing/lucky-coming/components/assistModal/modal.js");