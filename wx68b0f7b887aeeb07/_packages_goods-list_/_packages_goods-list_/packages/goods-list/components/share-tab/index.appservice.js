$gwx3_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_19 || [];
function gz$gwx3_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'a1a05'])
Z([a,[3,'padding-top: '],[[7],[3,'navPaddingTop']]])
Z(z[1][2])
Z([3,'toHome'])
Z([3,'c261ef'])
Z([3,'https://b.yzcdn.cn/goods_share/home_black.png'])
Z([3,'25'])
Z([[7],[3,'hasLoadAll']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_19=true;
var x=['./packages/goods-list/components/share-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_19_1()
var oTF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fUF=_v()
_(oTF,fUF)
if(_oz(z,2,e,s,gg)){fUF.wxVkey=1
var hWF=_mz(z,'a',['bind:tap',3,'class',1,'name',2,'size',3],[],e,s,gg)
_(fUF,hWF)
}
var cVF=_v()
_(oTF,cVF)
if(_oz(z,7,e,s,gg)){cVF.wxVkey=1
}
fUF.wxXCkey=1
fUF.wxXCkey=3
cVF.wxXCkey=1
_(r,oTF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/share-tab/index.wxml'] = [$gwx3_XC_19, './packages/goods-list/components/share-tab/index.wxml'];else __wxAppCode__['packages/goods-list/components/share-tab/index.wxml'] = $gwx3_XC_19( './packages/goods-list/components/share-tab/index.wxml' );
	;__wxRoute = "packages/goods-list/components/share-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/share-tab/index.js";define("packages/goods-list/components/share-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Ncc1",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Ncc1:function(o,t,i){i.r(t);var e=i("rqVN"),a=i("YeA1"),s=i("KDJo"),n=i("QFAZ"),r=getApp();Object(e.b)({properties:{shareFrom:{type:Number},show:{type:Boolean},groupTitle:{type:String},canShowNavBar:{type:Boolean},listQuery:{type:Object},totalAlias:{type:Array,value:[]}},data:{navBarHeight:"",navPaddingTop:"",navBarTitle:"",showTab:!1,hasLoadAll:!1},observers:{show(o){o&&this.setShowTab()},canShowNavBar(o){o&&!this.data.show&&this.setYZData({hasLoadAll:!0})},groupTitle(o){this.setYZData({navBarTitle:o})}},attached(){var{navBarHeight:o,statusBarHeight:t}=Object(n.b)(),{shareFrom:i,groupTitle:e}=this.data;this.setYZData({navBarHeight:o+"px",navPaddingTop:t+"px",navBarTitle:4===i?"全部商品":e})},methods:{toHome(){Object(a.a)().dmc.switchTab("Home",{kdt_id:r.getKdtId()})},setShowTab(){var o=r.getKdtId(),{shareFrom:t}=this.data;r.request({path:"/wscshop/shop/shop-meta-info.json",data:{kdt_id:o}}).then(o=>{var i=Object(s.e)(o);i&&r.logger.log({et:"view",ei:"view_recommend_tab",en:"推荐tab曝光",params:{share_from:t}}),this.setYZData({showTab:i,hasLoadAll:!0})})},onGotoVideoList(){var{shareFrom:o,totalAlias:t,listQuery:i}=this.data;r.logger.log({et:"click",ei:"click_recommend_tab",en:"推荐tab点击",params:{share_from:o}}),Object(a.a)().dmc.navigate("Share",{shareFrom:o,alias:t[0],listQuery:encodeURIComponent(JSON.stringify(i))})}}})},cqgp:function(o,t,i){var e=function(){return(e=Object.assign||function(o){for(var t,i=1,e=arguments.length;i<e;i++)for(var a in t=arguments[i])Object.prototype.hasOwnProperty.call(t,a)&&(o[a]=t[a]);return o}).apply(this,arguments)};t.a=function(o){var t=o.profitRange,i=void 0===t?[]:t,a=o.commissionSendType,s=void 0===a?0:a,n=o.customPointsName,r=void 0===n?"积分":n,m=o.commissionConfigDTO,c=i[0],h=i[1],l=function(o){var t=o.sendType,i=o.pointsName,e=o.config,a=o.maxCommission,s=o.minCommission,n=!!t;if(n&&e){var r=e.everyMoneyFen,m=void 0===r?0:r,c=e.points,h=void 0===c?0:c;a=parseInt(String(Math.floor(a/m)*h),10),s=parseInt(String(Math.floor(s/m)*h),10)}else a/=100,s/=100;return{maxCommissionStr:n?""+a+i:"¥"+a,minCommissionStr:n?""+s+i:"¥"+s,maxCommissionAmount:a,minCommissionAmount:s}}({sendType:s,pointsName:r,config:m,maxCommission:h=h||c,minCommission:c}),p=l.maxCommissionStr,d=l.minCommissionStr,u=l.maxCommissionAmount,g=u!==l.minCommissionAmount,v={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+d+" - "+p,commissionRange:i,maxCommission:u,unit:r,maxCommissionStr:u>0?p:"",isMultiCommission:g};return e(e({},v),{compatibleCommissionText:g?v.commissionRangeText:v.commissionText,compatibleCommission:g?d+" - "+p:p})}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/share-tab/index.js'});require("packages/goods-list/components/share-tab/index.js");