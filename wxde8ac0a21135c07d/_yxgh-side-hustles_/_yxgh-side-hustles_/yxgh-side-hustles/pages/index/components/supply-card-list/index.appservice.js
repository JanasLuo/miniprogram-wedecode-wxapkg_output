$gwx103_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_8 || [];
function gz$gwx103_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'supply-card-list-container'])
Z([[2,'&&'],[[7],[3,'selectedSupply']],[[2,'==='],[[6],[[7],[3,'selectedSupply']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'GROUP']]]])
Z([3,'分销标题'])
Z([3,'introduction'])
Z([3,'aspectFit'])
Z([[7],[3,'introductionSelectedActivity']])
Z([3,'openExplainPopup'])
Z([3,'onSelectedSupplyShare'])
Z([1,0])
Z([1,true])
Z([[7],[3,'selectedSupply']])
Z([[2,'&&'],[[7],[3,'selectedSupply']],[[2,'==='],[[6],[[7],[3,'selectedSupply']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'SINGLE']]]])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[7],[3,'introductionSelectedSku']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,''])
Z([[6],[[7],[3,'selectedSupply']],[3,'skuSupply']])
Z([[6],[[7],[3,'selectedSupply']],[3,'supplyId']])
Z([[2,'>'],[[6],[[7],[3,'supplyList']],[3,'length']],[1,0]])
Z(z[2])
Z([3,'introduction-copywriting'])
Z(z[4])
Z([[7],[3,'introductionCopywriting']])
Z([[7],[3,'supplyList']])
Z([3,'supplyId'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'GROUP']]])
Z(z[6])
Z([3,'onShareBtnClick'])
Z([[7],[3,'index']])
Z([1,false])
Z([[7],[3,'item']])
Z(z[6])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_8=true;
var x=['./yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_8_1()
var hEC=_n('view')
_rz(z,hEC,'class',0,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,1,e,s,gg)){oFC.wxVkey=1
var oHC=_mz(z,'image',['alt',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oFC,oHC)
var lIC=_mz(z,'ffaf',['bind:explain',6,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],e,s,gg)
_(oFC,lIC)
}
else if(_oz(z,11,e,s,gg)){oFC.wxVkey=2
var aJC=_mz(z,'image',['alt',12,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oFC,aJC)
var tKC=_mz(z,'bbea',['bind:share',16,'index',1,'isEmbed',2,'lxMcBid',3,'skuItem',4,'supplyId',5],[],e,s,gg)
_(oFC,tKC)
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,22,e,s,gg)){cGC.wxVkey=1
var eLC=_mz(z,'image',['alt',23,'class',1,'mode',2,'src',3],[],e,s,gg)
_(cGC,eLC)
var bMC=_v()
_(cGC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
if(_oz(z,29,oPC,xOC,gg)){hSC.wxVkey=1
var oTC=_mz(z,'ffaf',['bind:explain',30,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],oPC,xOC,gg)
_(hSC,oTC)
}
else{hSC.wxVkey=2
var cUC=_mz(z,'dcdj',['bind:explain',35,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],oPC,xOC,gg)
_(hSC,cUC)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
hSC.wxXCkey=3
return fQC
}
bMC.wxXCkey=4
_2z(z,27,oNC,e,s,gg,bMC,'item','index','supplyId')
}
oFC.wxXCkey=1
oFC.wxXCkey=3
oFC.wxXCkey=3
cGC.wxXCkey=1
cGC.wxXCkey=3
_(r,hEC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'] = [$gwx103_XC_8, './yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'] = $gwx103_XC_8( './yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/supply-card-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/supply-card-list/index.js";define("yxgh-side-hustles/pages/index/components/supply-card-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../adaptor/index.js"))&&e.__esModule?e:{default:e},i=require("../../constant.js"),p=require("../../types/index.js"),u=-999;t.default.Component({properties:{supplyList:{type:Array,default:[]},selectedSupply:{type:Object,default:{}},ch:{type:Number,default:-1}},data:{introductionCopywriting:t.default.Images.projects.marketing.sideHustles.introduction_copywriting,introductionSelectedActivity:t.default.Images.projects.marketing.sideHustles.introduction_selected_activity,introductionSelectedSku:t.default.Images.projects.marketing.sideHustles.introduction_selected_sku,ESupplyOrganizeType:i.ESupplyOrganizeType},methods:{onShareBtnClick:function(e){var l=e.detail||{},s=l.supplyInfo,d=l.index,o=s||{},r=o.supplyId,n=o.type,y=o.sourceType;t.default.lxModule.click(i.LX_CONFIG.INDEX.SUPPLY_CARD_SHARE_BTN_MC_BID,{business_type:y,item_id:r,item_type:n,module_index_id:d,page_from:this.properties.ch,module_type:p.ESupplyCardPositionType.Normal,sku_id:u}),n===i.ESupplyOrganizeType.SINGLE?this.triggerEvent("shareclicktonavigate",{supplyInfo:s}):this.triggerEvent("shareclick",{supplyInfo:s})},openExplainPopup:function(e){var u=e.detail||{},l=u.supplyInfo,s=u.isSelected,d=u.index,o=l||{},r=o.supplyId,n=o.type,y=o.sourceType,a=o.feedCard;t.default.lxModule.click(i.LX_CONFIG.INDEX.SUPPLY_CARD_RULE_EXPLAIN_MC_BID,{business_type:y,item_id:r,item_type:n,module_index_id:d,module_type:s?p.ESupplyCardPositionType.Fixed:p.ESupplyCardPositionType.Normal});var _=(null==a?void 0:a.note)||"";_&&this.triggerEvent("showexplain",{explain:_})},onSelectedSupplyShare:function(){var e=this.properties.selectedSupply;if(e&&e.type){var l=e||{},s=l.supplyId,d=l.type,o=l.sourceType,r=l.skuSupply,n=d===i.ESupplyOrganizeType.SINGLE?null==r?void 0:r.skuId:u;t.default.lxModule.click(i.LX_CONFIG.INDEX.SUPPLY_CARD_SHARE_BTN_MC_BID,{business_type:o,item_id:s,item_type:d,module_index_id:0,page_from:this.properties.ch,module_type:p.ESupplyCardPositionType.Fixed,sku_id:n||u}),this.triggerEvent("shareclick",{supplyInfo:e})}}},observers:{selectedSupply:function(e){var l=e||{},s=l.supplyId,d=l.type,o=l.sourceType,r=l.skuSupply;if(s&&d&&o){var n=d===i.ESupplyOrganizeType.SINGLE?null==r?void 0:r.skuId:u;t.default.lxModule.view(i.LX_CONFIG.INDEX.SUPPLY_CARD_MV_BID,{business_type:o,item_id:s,item_type:d,module_index_id:0,module_type:p.ESupplyCardPositionType.Fixed,sku_id:n||u})}}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/supply-card-list/index.js'});require("yxgh-side-hustles/pages/index/components/supply-card-list/index.js");