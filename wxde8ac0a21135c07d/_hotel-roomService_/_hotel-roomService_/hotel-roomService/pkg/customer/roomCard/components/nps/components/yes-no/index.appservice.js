$gwx34_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_79 || [];
function gz$gwx34_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'choice-question'])
Z([[2,'>'],[[7],[3,'questionAll']],[1,1]])
Z([[7],[3,'questionAll']])
Z([[7],[3,'questionIndex']])
Z([[7],[3,'isShowOpenQuestion']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_79=true;
var x=['./hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_79_1()
var oB4=_n('view')
_rz(z,oB4,'class',0,e,s,gg)
var lC4=_v()
_(oB4,lC4)
if(_oz(z,1,e,s,gg)){lC4.wxVkey=1
var tE4=_mz(z,'question-index',['questionAll',2,'questionIndex',1],[],e,s,gg)
_(lC4,tE4)
}
var aD4=_v()
_(oB4,aD4)
if(_oz(z,4,e,s,gg)){aD4.wxVkey=1
}
lC4.wxXCkey=1
lC4.wxXCkey=3
aD4.wxXCkey=1
_(r,oB4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.wxml'] = [$gwx34_XC_79, './hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.wxml'] = $gwx34_XC_79( './hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.js";define("hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0});Component({properties:{questionItem:{type:Object,observer:function(){this.init()}},questionOneByOne:{type:Boolean,value:!1},questionIndex:{type:Number,value:0},questionAll:{type:Number,value:0}},data:{optionTagList:[],choosedOptions:[],maxLength:300,isShowOpenQuestion:!1,otherAnswerResult:"",text:"",textLength:0},methods:{init:function(){this.cleanData();var t=this.data.questionItem,e=null==t?void 0:t.options,o=e&&e.map((function(t){return{optionClass:"optionTag",optionText:t.content,score:t.score}}))||[];t.otherOption&&o.push({optionClass:"optionTag",optionText:"其他"}),o.length&&this.setData({optionTagList:o})},cleanData:function(){this.setData({optionTagList:[],choosedOptions:[],maxLength:300,isShowOpenQuestion:!1,otherAnswerResult:"",text:"",textLength:0,isEmbedFirstQuestion:!1,isModalFirstQuestion:!1})},onChooseTag:function(t){var e=t.currentTarget.dataset.info||{};console.log(e,"================================"),"不清楚"===e.optionText?this.setData({isShowOpenQuestion:!0}):this.setData({isShowOpenQuestion:!1,otherAnswerResult:""});var o=this.data.choosedOptions,n=this.data.optionTagList,s=o.indexOf(e.optionText);o.splice(s,1),-1!==s&&o.push(e.optionText);var i=this.data.questionOneByOne?"active red":"active",a=n.map((function(t){return t.optionClass=t.optionText===e.optionText?"optionTag "+i:"optionTag",t}));this.setData({choosedOptions:o,optionTagList:a});var r="不清楚"!==e.optionText,h={answerValue:e.score||"",answerResult:o,otherAnswerResult:this.data.otherAnswerResult,submit:r};this.triggerEvent("onScore",h)},textInput:function(e){var o=e.detail.value.length,n=e.detail.value;if(o>this.data.maxLength)return t.showToast({title:"最多可输入"+this.data.maxLength+"个字",icon:"none"}),void this.setData({text:n.slice(0,this.data.maxLength),textLength:this.data.maxLength});this.setData({text:e.detail.value,textLength:o,otherAnswerResult:n});var s={answerValue:"",answerResult:this.data.choosedOptions,otherAnswerResult:this.data.otherAnswerResult};this.triggerEvent("onScore",s)}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.js'});require("hotel-roomService/pkg/customer/roomCard/components/nps/components/yes-no/index.js");