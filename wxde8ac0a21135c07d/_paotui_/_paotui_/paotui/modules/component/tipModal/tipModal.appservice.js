$gwx102_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_31 || [];
function gz$gwx102_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tipModalVisible']])
Z([3,'preventD'])
Z([a,[3,'slide external-modal-style '],[[2,'?:'],[[7],[3,'tipModalVisible']],[1,'visible'],[1,'hidden']]])
Z([3,'modal-header'])
Z([3,'header-background'])
Z([3,'header-icon'])
Z([3,'https://p0.meituan.net/ingee/8be84d11ad9da7308b2bcd11290f0b5811330.png'])
Z([3,'debounce'])
Z([3,'close-button'])
Z([3,'closeButtonClicked-1000'])
Z([3,'https://p0.meituan.net/paotui/kg0jpjrrxe.png'])
Z([[7],[3,'tipPurposeNote']])
Z([3,'modal-body'])
Z([[7],[3,'showPaidTipStatus']])
Z([[7],[3,'tipTags']])
Z([3,'id'])
Z([3,'onTagSelected'])
Z([a,[3,'tag-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectedTipTagId']]],[1,'tag-selected '],[1,'']],[3,' '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'item']],[3,'amount']],[[7],[3,'maximumTip']]],[1,'tag-disabled'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'text']],[1,'不加了']],[1,'tag-item-chinese'],[1,'']]])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectedTipTagId']]])
Z([3,'icon-for-selected-tag'])
Z([3,'https://p0.meituan.net/paotui/l6lm3452fa.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_31=true;
var x=['./paotui/modules/component/tipModal/tipModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_31_1()
var o0J=_v()
_(r,o0J)
if(_oz(z,0,e,s,gg)){o0J.wxVkey=1
}
var lAK=_mz(z,'view',['catch:touchmove',1,'class',1],[],e,s,gg)
var aBK=_n('view')
_rz(z,aBK,'class',3,e,s,gg)
var eDK=_n('image')
_rz(z,eDK,'class',4,e,s,gg)
_(aBK,eDK)
var bEK=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(aBK,bEK)
var oFK=_mz(z,'image',['bind:tap',7,'class',1,'data-tap-method',2,'src',3],[],e,s,gg)
_(aBK,oFK)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,11,e,s,gg)){tCK.wxVkey=1
}
tCK.wxXCkey=1
_(lAK,aBK)
var xGK=_n('view')
_rz(z,xGK,'class',12,e,s,gg)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,13,e,s,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(xGK,fIK)
var cJK=function(oLK,hKK,cMK,gg){
var lOK=_mz(z,'view',['bind:tap',16,'class',1,'data-value',2],[],oLK,hKK,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,19,oLK,hKK,gg)){aPK.wxVkey=1
var tQK=_mz(z,'image',['class',20,'src',1],[],oLK,hKK,gg)
_(aPK,tQK)
}
aPK.wxXCkey=1
aPK.wxXCkey=3
_(cMK,lOK)
return cMK
}
fIK.wxXCkey=4
_2z(z,14,cJK,e,s,gg,fIK,'item','index','id')
oHK.wxXCkey=1
_(lAK,xGK)
_(r,lAK)
o0J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/tipModal/tipModal.wxml'] = [$gwx102_XC_31, './paotui/modules/component/tipModal/tipModal.wxml'];else __wxAppCode__['paotui/modules/component/tipModal/tipModal.wxml'] = $gwx102_XC_31( './paotui/modules/component/tipModal/tipModal.wxml' );
	;__wxRoute = "paotui/modules/component/tipModal/tipModal";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/tipModal/tipModal.js";define("paotui/modules/component/tipModal/tipModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../constants.js");var i=t(require("../../customComponent.js")),e=require("../../utils/log.js"),a=require("./config.js"),o=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0});(0,i.default)({externalClasses:["external-modal-style"],data:a.TIP_MODAL_DEFAULT_STATE,properties:{tipModalVisible:{type:Boolean,value:a.TIP_MODAL_DEFAULT_PROPS.tipModalVisible,observer:function(){o.hideKeyboard({complete:function(){}})}},tipPurposeNote:{type:String,value:a.TIP_MODAL_DEFAULT_PROPS.tipPurposeNote},tipTags:{type:Object,value:a.TIP_MODAL_DEFAULT_PROPS.tipTags},paidTip:{type:Number,value:a.TIP_MODAL_DEFAULT_PROPS.paidTip},maximumTip:{type:Number,value:a.TIP_MODAL_DEFAULT_PROPS.maximumTip},showPaidTipStatus:{type:Boolean,value:a.TIP_MODAL_DEFAULT_PROPS.showPaidTipStatus},supplementaryNotes:{type:String,value:a.TIP_MODAL_DEFAULT_PROPS.supplementaryNotes},confirmationButtonText:{type:String,value:a.TIP_MODAL_DEFAULT_PROPS.confirmationButtonText},source:{type:String,value:a.TIP_MODAL_DEFAULT_PROPS.source}},observers:{"tipAmount, tipInputFocused":function(t){var i=t>0&&t<=this.data.maximumTip||this.data.tipTags.map((function(t){return t.id})).includes(this.data.selectedTipTagId)&&t<=this.data.maximumTip;this.setData({confirmationButtonClickable:i})},tipModalVisible:function(t){var i=this;if(t){if(!this.data.tipTags.map((function(t){return t.id})).includes(this.data.selectedTipTagId))return;var e=this.data.tipTags.find((function(t){return t.id===i.data.selectedTipTagId}));e.amount>this.data.maximumTip?this.setData({tipAmount:0,selectedTipTagId:-1}):this.setData({tipAmount:e.amount})}}},methods:{preventD:function(){},confirmationButtonClicked:function(){if(this.data.confirmationButtonClickable){var t=this.data.tipAmount;this.triggerEvent("confirmation-button-clicked",{amount:t}),(0,e.log)("["+this.data.source+"]-[tipModal.confirmationButtonClicked]","用户点击小费弹层的确认按钮, 小费弹层内的面额为"+t)}},closeButtonClicked:function(){this.triggerEvent("close-button-clicked"),(0,e.log)("["+this.data.source+"]-[tipModal.closeButtonClicked]","用户点击小费弹层的关闭按钮")},onTagSelected:function(t){var i,a,n,u,s,l,d,p=null!==(u=null===(n=null===(a=null===(i=null==t?void 0:t.currentTarget)||void 0===i?void 0:i.dataset)||void 0===a?void 0:a.value)||void 0===n?void 0:n.id)&&void 0!==u?u:this.data.selectedTipTagId,r=null===(d=null===(l=null===(s=null==t?void 0:t.currentTarget)||void 0===s?void 0:s.dataset)||void 0===l?void 0:l.value)||void 0===d?void 0:d.amount;r>this.data.maximumTip?(0,e.log)("["+this.data.source+"]-[tipModal.onTagSelected]","用户点击小费标签, 标签面额超出最大面额, 点击无效"):(this.setData({selectedTipTagId:p,tipText:"",tipAmount:r,confirmationButtonClickable:!0}),o.hideKeyboard({complete:function(){}}),(0,e.log)("["+this.data.source+"]-[tipModal.onTagSelected]","用户点击小费标签, 小费更新为"+r))},onTipInputClicked:function(){this.setData({tipInputFocused:!0}),(0,e.log)("["+this.data.source+"]-[tipModal.onTipInputClicked]","用户点击其他金额区域")},onTipInputChange:function(t){var i,a=this;i=""===t.detail.value||/^([1-9])\d?\d?$/.test(t.detail.value)?t.detail.value:this.data.tipText;var o=Number(i);this.setData({tipText:t.detail.value,tipAmount:o},(function(){i!==t.detail.value&&a.setData({tipText:i,tipAmount:o})})),(0,e.log)("["+this.data.source+"]-[tipModal.onTipInputChange]","其他金额区域内容变更, 小费更新为"+o)},onTipInputFocus:function(t){this.setData({selectedTipTagId:-1}),this.onTipInputChange(t),(0,e.log)("["+this.data.source+"]-[tipModal.onTipInputFocus]","聚焦到其他金额输入框")},onTipInputBlur:function(){this.setData({tipInputFocused:!1}),(0,e.log)("["+this.data.source+"]-[tipModal.onTipInputBlur]","其他金额输入框失去焦点")}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/tipModal/tipModal.js'});require("paotui/modules/component/tipModal/tipModal.js");