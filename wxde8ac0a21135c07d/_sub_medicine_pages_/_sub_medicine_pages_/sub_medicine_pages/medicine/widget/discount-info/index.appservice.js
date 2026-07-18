$gwx63_XC_216=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_216 || [];
function gz$gwx63_XC_216_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'true'])
Z([3,'height: 100%; display: flex; flex-direction: column;'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'discount_info']]]],[[2,'>'],[[6],[[7],[3,'discount_info']],[3,'length']],[1,0]]])
Z([[7],[3,'cid']])
Z([[7],[3,'commonLxParams']])
Z([[7],[3,'discount_info']])
Z([1,7])
Z([3,'parentIndex'])
Z([3,'couponCategory'])
Z([[2,'||'],[[7],[3,'coupon_category_list']],[[4],[[5]]]])
Z([3,'index'])
Z([[2,'||'],[[6],[[7],[3,'couponCategory']],[3,'coupon_list']],[[4],[[5]]]])
Z([3,'coupon_id'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'coupon_show_type']],[1,4]])
Z([3,'onMemberCellRefresh'])
Z(z[3])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'container_template']],[[6],[[6],[[7],[3,'poiInfo']],[3,'container_template']],[3,'type']]],[1,0]])
Z([[7],[3,'index']])
Z([[7],[3,'parentIndex']])
Z([[7],[3,'wm_poi_id']])
Z([[7],[3,'poi_member_grade']])
Z([[7],[3,'poi_id_str']])
Z([[7],[3,'rootTag']])
Z([[7],[3,'item']])
Z([[7],[3,'stid']])
Z([[6],[[7],[3,'item']],[3,'tab_type']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_216=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_216=true;
var x=['./sub_medicine_pages/medicine/widget/discount-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_216_1()
var t1FC=_mz(z,'scroll-view',['scrollY',0,'style',1],[],e,s,gg)
var e2FC=_v()
_(t1FC,e2FC)
if(_oz(z,2,e,s,gg)){e2FC.wxVkey=1
var b3FC=_mz(z,'info-discount-cell',['cid',3,'commonLxParams',1,'info',2,'maxFold',3],[],e,s,gg)
_(e2FC,b3FC)
}
var o4FC=_v()
_(t1FC,o4FC)
var x5FC=function(f7FC,o6FC,c8FC,gg){
var o0FC=_v()
_(c8FC,o0FC)
var cAGC=function(lCGC,oBGC,aDGC,gg){
var eFGC=_v()
_(aDGC,eFGC)
if(_oz(z,13,lCGC,oBGC,gg)){eFGC.wxVkey=1
var bGGC=_mz(z,'member-coupon-cell',['bind:refresh',14,'cid',1,'container_type',2,'index',3,'parentIndex',4,'poiId',5,'poiMemberGrade',6,'poi_id_str',7,'rootTag',8,'source',9,'stid',10,'tab_code',11],[],lCGC,oBGC,gg)
_(eFGC,bGGC)
}
eFGC.wxXCkey=1
eFGC.wxXCkey=3
return aDGC
}
o0FC.wxXCkey=4
_2z(z,11,cAGC,f7FC,o6FC,gg,o0FC,'item','index','coupon_id')
return c8FC
}
o4FC.wxXCkey=4
_2z(z,9,x5FC,e,s,gg,o4FC,'couponCategory','parentIndex','')
e2FC.wxXCkey=1
e2FC.wxXCkey=3
_(r,t1FC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_216";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_216();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/widget/discount-info/index.wxml'] = [$gwx63_XC_216, './sub_medicine_pages/medicine/widget/discount-info/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/widget/discount-info/index.wxml'] = $gwx63_XC_216( './sub_medicine_pages/medicine/widget/discount-info/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/widget/discount-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/widget/discount-info/index.js";define("sub_medicine_pages/medicine/widget/discount-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=i(require("../../base/commonComponent-require.js")),e=i(require("../../bridge/msc-bridge/index.js")),o=require("../../base/logan/index.js"),n=(i(require("../../base/commonComponent-widget.js")),require("./lx/index.js")),r=require("./context.js"),a=require("./constants/index.js"),s=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),d=e.default.api.notifyNativeCouponStateChange,u=null;Component({behaviors:[t.default],properties:{drug_extra_data:{type:String,value:""},modalData:{type:String,value:""}},timer:null,data:{source:{},show:!1,cid:""},lifetimes:{attached:function(){this.init()},detached:function(){this.timer&&clearTimeout(this.timer),r.DiscountInfoContext.events.off(a.DiscountInfoEvent.COUPON_STATE_CHANGED,u),u=null},ready:function(){}},methods:{init:function(){var i=this;this.render(),r.DiscountInfoContext.events.once(a.DiscountInfoEvent.DISMISS_WIDGET_CONTAINER,(function(){i.timer=setTimeout((function(){var t,e,n,r,s;i.triggerEvent(a.DiscountInfoEvent.DISMISS_WIDGET_CONTAINER,{close:!0}),(0,o.loganWrite)({prefix:"discount-info-widget",info:{type:"close discount info widget",poi_id:null===(t=i.data)||void 0===t?void 0:t.wm_poi_id,poi_id_str:null===(e=i.data)||void 0===e?void 0:e.poi_id_str,discount_info:null===(n=i.data)||void 0===n?void 0:n.discount_info,coupon_category_list:null===(r=i.data)||void 0===r?void 0:r.coupon_category_list,poi_member_grade:null===(s=i.data)||void 0===s?void 0:s.poi_member_grade}})}),0)})),u=this.onCouponStateChange.bind(this),r.DiscountInfoContext.events.on(a.DiscountInfoEvent.COUPON_STATE_CHANGED,u)},closeDialog:function(){this.triggerEvent(a.DiscountInfoEvent.DISMISS_WIDGET_CONTAINER,{close:!0})},onCouponStateChange:function(i){var t=this,e=i.couponItem;i.isMTPayCoupon||d({poi_id:JSON.stringify(this.data.wm_poi_id),poi_id_str:this.data.poi_id_str,coupon_item:JSON.stringify(e)}).then((function(){})).catch((function(i){console.error(i),s.showToast({title:i.errMsg,icon:"none",_mt:{from:t}}),(0,o.loganWrite)({prefix:"discount-info-widget",info:{type:"native coupon state change bridge fail",poi_id:t.data.wm_poi_id,coupon_item:e,error:i}})}))},onMemberCellRefresh:function(i){var t,e,o=i.detail,n=o.parentIndex,s=o.index,d=o.data,u=this.data.coupon_category_list||[];null==u||null===(t=u[n])||void 0===t||null===(e=t.coupon_list)||void 0===e||e.splice(s,1,d),this.setData({coupon_category_list:u}),r.DiscountInfoContext.events.emit(a.DiscountInfoEvent.COUPON_STATE_CHANGED,{couponItem:d,idx:this.properties.index})},onWidgetDataChange:function(i){console.warn(i,"+++++onWidgetDataChange+++++")},getRenderData:function(){if(""!==this.properties.modalData)try{return JSON.parse(this.properties.modalData)}catch(i){return console.error(i),{}}return r.DiscountInfoContext.getModel()||{}},render:function(){var i=this,t=this.getRenderData();this.setData({discount_info:t.discount_info,wm_poi_id:t.wm_poi_id,poi_id_str:t.poi_id_str,stid:t.stid,cid:t.cid,commonLxParams:{poi_id:t.poi_id_str||t.wm_poi_id||"",spu_id:t.spu_id||"",sku_id:t.sku_id||"",stid:t.stid||"",upc_code:t.upc_code||""}},(function(){i.setData({coupon_category_list:t.coupon_category_list,poi_member_grade:t.poi_member_grade}),i.lxView(n.BRAND_PAGE_VIEW_BID,{stid:i.data.source.stid,poi_id:i.data.source.poi_id_str||i.data.source.wm_poi_id,tab_code:2})}))}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/widget/discount-info/index.js'});require("sub_medicine_pages/medicine/widget/discount-info/index.js");