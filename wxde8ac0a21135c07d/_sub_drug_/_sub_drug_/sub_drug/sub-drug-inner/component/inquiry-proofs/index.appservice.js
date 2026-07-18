$gwx59_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_22 || [];
function gz$gwx59_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'proof-container'])
Z([1,true])
Z([3,'closeProofSelect'])
Z([[7],[3,'showImgs']])
Z([3,'body'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'proof_type']],[1,1]],[[6],[[7],[3,'recipeList']],[3,'length']]])
Z([3,'onProofSwiperChange'])
Z([3,'images-container proof-spec'])
Z([[7],[3,'recipeCurrent']])
Z([3,'#FFCC33'])
Z([3,'#D3D3D3'])
Z([[7],[3,'recipeList']])
Z([3,'index'])
Z([3,'proof-image'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'proof_type']],[1,2]],[[6],[[7],[3,'caseList']],[3,'length']]])
Z(z[6])
Z(z[7])
Z([[7],[3,'caseCurrent']])
Z(z[9])
Z(z[10])
Z([[7],[3,'caseList']])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[1])
Z(z[2])
Z([[7],[3,'showPicker']])
Z([3,'upload-picker'])
Z(z[4])
Z([[7],[3,'btnTypes']])
Z([3,'uploadProof'])
Z([3,'upload-button'])
Z([[7],[3,'item']])
Z([[2,'==='],[[7],[3,'item']],[1,'camera']])
Z([[2,'==='],[[7],[3,'item']],[1,'album']])
Z([[2,'==='],[[7],[3,'item']],[1,'history']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_22=true;
var x=['./sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_22_1()
var bKL=_n('view')
_rz(z,bKL,'class',0,e,s,gg)
var oLL=_mz(z,'picker-custom',['animate',1,'bind:close',1,'show',2],[],e,s,gg)
var xML=_n('view')
_rz(z,xML,'slot',4,e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,5,e,s,gg)){oNL.wxVkey=1
var fOL=_mz(z,'swiper',['bindchange',6,'class',1,'current',2,'indicatorActiveColor',3,'indicatorColor',4],[],e,s,gg)
var cPL=_v()
_(fOL,cPL)
var hQL=function(cSL,oRL,oTL,gg){
var aVL=_mz(z,'image',['class',13,'mode',1,'src',2],[],cSL,oRL,gg)
_(oTL,aVL)
return oTL
}
cPL.wxXCkey=4
_2z(z,11,hQL,e,s,gg,cPL,'item','index','index')
_(oNL,fOL)
}
else if(_oz(z,16,e,s,gg)){oNL.wxVkey=2
var tWL=_mz(z,'swiper',['bindchange',17,'class',1,'current',2,'indicatorActiveColor',3,'indicatorColor',4],[],e,s,gg)
var eXL=_v()
_(tWL,eXL)
var bYL=function(x1L,oZL,o2L,gg){
var c4L=_mz(z,'image',['class',24,'mode',1,'src',2],[],x1L,oZL,gg)
_(o2L,c4L)
return o2L
}
eXL.wxXCkey=4
_2z(z,22,bYL,e,s,gg,eXL,'item','index','index')
_(oNL,tWL)
}
else{oNL.wxVkey=3
}
oNL.wxXCkey=1
oNL.wxXCkey=3
oNL.wxXCkey=3
_(oLL,xML)
_(bKL,oLL)
var h5L=_mz(z,'picker-custom',['animate',27,'bind:close',1,'show',2],[],e,s,gg)
var o6L=_mz(z,'view',['class',30,'slot',1],[],e,s,gg)
var c7L=_v()
_(o6L,c7L)
var o8L=function(a0L,l9L,tAM,gg){
var bCM=_mz(z,'view',['bindtap',33,'class',1,'data-type',2],[],a0L,l9L,gg)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,36,a0L,l9L,gg)){oDM.wxVkey=1
}
var xEM=_v()
_(bCM,xEM)
if(_oz(z,37,a0L,l9L,gg)){xEM.wxVkey=1
}
var oFM=_v()
_(bCM,oFM)
if(_oz(z,38,a0L,l9L,gg)){oFM.wxVkey=1
}
oDM.wxXCkey=1
xEM.wxXCkey=1
oFM.wxXCkey=1
_(tAM,bCM)
return tAM
}
c7L.wxXCkey=2
_2z(z,32,o8L,e,s,gg,c7L,'item','index','')
_(h5L,o6L)
_(bKL,h5L)
_(r,bKL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'] = [$gwx59_XC_22, './sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'] = $gwx59_XC_22( './sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/component/inquiry-proofs/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/component/inquiry-proofs/index.js";define("sub_drug/sub-drug-inner/component/inquiry-proofs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../utils/uploadImg.js"),s=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),a=require("../../../../shangou/api/index.js").getUserProofInquiry;Component({properties:{proofParam:{type:Object,value:{},observer:function(e){var t=this,o=e.medical_user_id,s=e.illness_code;s&&(s=s.toString()),o===this.medical_user_id&&s===this.illness_code||(this.askApi=!1,this.setData({recipeList:[],recipePage:1,recipeCount:0,recipeCurrent:0,caseList:[],casePage:1,caseCount:0,caseCurrent:0,proof_type:1},(function(){t.askApi=!0,t.medical_user_id=o,t.illness_code=s})))}},proofShow:{type:Boolean,value:!1,observer:function(e){"history"===this.properties.btnTypes?this.setData({showImgs:e}):this.setData({showPicker:e})}},btnTypes:{type:[Array,String],value:["camera","album","history"]},uploadNum:{type:Number,value:1},sceneToken:{type:String,value:""},uploadHistorySucc:{type:Boolean,value:!1,observer:function(e){this.setData({uploadSucc:e})}},currentHasAuthed:{type:Boolean,value:!1,observer:function(e){(this.setData({currentHasAuthed:e}),this.properties.proofShow)&&(e&&!this.data.recipeList.length&&this.getHistoryProof(1),this.setData({showImgs:!0,showPicker:!1}))}},bucket:{type:String,value:"inquiryUpload"}},observers:{},data:{showPicker:!1,showImgs:!1,recipeList:[],recipePage:1,recipeCount:0,recipeCurrent:0,caseList:[],casePage:1,caseCount:0,caseCurrent:0,proof_type:1,toastShow:!1,toastMessage:"",uploadSucc:!1},ready:function(){this.askApi=!0,this.medical_user_id=0,this.illness_code=0},methods:{closeProofSelect:function(){this.setData({showImgs:!1,showPicker:!1}),this.onProofEvent("proofShow",!1)},chooseProofType:function(e){var t=1*e.target.dataset.type;t!==this.data.proof_type&&((1===t&&this.data.recipeCount<1||2===t&&this.data.caseCount<1)&&this.getHistoryProof(t),this.setData({proof_type:t}),this.onProofEvent("proofType",t))},confirmProofAdd:function(){var e=this.data.proof_type,t="";(t=1===e?this.data.recipeList[this.data.recipeCurrent]:this.data.caseList[this.data.caseCurrent]).type=e,this.onProofEvent("confirmPic",t),this.data.uploadSucc&&this.closeProofSelect()},uploadProof:function(e){var t=this,s=e.target.dataset.type;if("history"===s){if(this.data.currentHasAuthed&&this.onProofEvent("proofType",this.data.proof_type),this.onProofEvent("check",!0),this.data.currentHasAuthed){var a=this.data.proof_type,r=1===a?"recipeList":"caseList";this.data[r].length<1&&this.getHistoryProof(a),this.onProofEvent("proofType",a),this.setData({showImgs:!0,showPicker:!1})}}else"camera"!==s&&"album"!==s||(this.setData({showPicker:!1}),this.onProofEvent("down",!0),new Promise((function(e,a){(0,o.uploadImg)(t.properties.uploadNum,t.properties.sceneToken,s,t.properties.bucket).then((function(t){e(t)})).catch((function(e){a(e)}))})).then((function(e){t.onProofEvent(s,e)})).catch((function(e){t.onProofEvent(s,e)})));this.onProofEvent("btnClick",s)},onProofSwiperChange:function(e){var t=e.detail.current,o=this.data.proof_type,s=0,a=0;1===o?(s=this.data.recipeList.length,a=this.data.recipeCount,this.setData({recipeCurrent:t})):(s=this.data.caseList.length,a=this.data.caseCount,this.setData({caseCurrent:t})),t<a-1&&t===s-1&&this.getHistoryProof(o)},getHistoryProof:function(o){var r=this;return t(e().mark((function t(){var i,n,c,p,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.askApi){e.next=2;break}return e.abrupt("return");case 2:return r.askApi=!1,i=o||r.data.proof_type,n=r.data[1===i?"recipePage":"casePage"],e.prev=5,c={medical_user_id:"",illness_code:"",proof_type:i,page_no:n,page_size:20},Object.assign(c,r.properties.proofParam),e.next=10,a(c);case 10:if(!(p=e.sent)){e.next=17;break}if(!((u=p.inquiry_proof_list||[]).length<1)){e.next=15;break}return e.abrupt("return");case 15:1===i?(r.setData({recipeList:r.data.recipeList.concat(u),recipePage:n+1,recipeCount:p.count||r.data.recipeCount}),r.onProofEvent("recipeList",r.data.recipeList)):(r.setData({caseList:r.data.caseList.concat(u),casePage:n+1,caseCount:p.count||r.data.caseCount}),r.onProofEvent("caseList",r.data.caseList)),r.askApi=!0;case 17:e.next=23;break;case 19:e.prev=19,e.t0=e.catch(5),r.askApi=!0,s.showToast({title:e.t0.msg||"您的网络好像不太给力，请稍后再试～",icon:"none"});case 23:case"end":return e.stop()}}),t,null,[[5,19]])})))()},onProofEvent:function(e,t){this.triggerEvent("onProofEvent",{key:e,value:t})}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/component/inquiry-proofs/index.js'});require("sub_drug/sub-drug-inner/component/inquiry-proofs/index.js");