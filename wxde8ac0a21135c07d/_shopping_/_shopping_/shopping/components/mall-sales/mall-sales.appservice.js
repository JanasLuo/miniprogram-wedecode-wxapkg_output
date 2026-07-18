$gwx24_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_8 || [];
function gz$gwx24_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModule']])
Z([3,'mall-sales-container'])
Z([3,'goToUrl'])
Z([3,'headline-container'])
Z([[7],[3,'moreJumpUrl']])
Z([[7],[3,'showMore']])
Z([[2,'<'],[[6],[[7],[3,'discountList']],[3,'length']],[1,3]])
Z([3,'idx'])
Z([[7],[3,'discountList']])
Z([[7],[3,'discountId']])
Z([[7],[3,'item']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'sales-item-container'])
Z(z[10])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'item']],[3,'shopName']])
Z([3,'poi-image'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_8=true;
var x=['./shopping/components/mall-sales/mall-sales.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_8_1()
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
var oDF=_n('view')
_rz(z,oDF,'class',1,e,s,gg)
var oFF=_mz(z,'view',['bindtap',2,'class',1,'data-url',2],[],e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,5,e,s,gg)){fGF.wxVkey=1
}
fGF.wxXCkey=1
_(oDF,oFF)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,6,e,s,gg)){xEF.wxVkey=1
var cHF=_v()
_(xEF,cHF)
var hIF=function(cKF,oJF,oLF,gg){
var aNF=_n('mall-sales-single-item')
_rz(z,aNF,'discount',10,cKF,oJF,gg)
_(oLF,aNF)
return oLF
}
cHF.wxXCkey=4
_2z(z,8,hIF,e,s,gg,cHF,'item','idx','{{ discountId }}')
}
else{xEF.wxVkey=2
var tOF=_v()
_(xEF,tOF)
var ePF=function(oRF,bQF,xSF,gg){
var fUF=_n('view')
_rz(z,fUF,'class',14,oRF,bQF,gg)
var hWF=_mz(z,'mall-sales-item-image',['multiple',-1,'discount',15,'idx',1],[],oRF,bQF,gg)
_(fUF,hWF)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,17,oRF,bQF,gg)){cVF.wxVkey=1
var oXF=_n('image')
_rz(z,oXF,'class',18,oRF,bQF,gg)
_(cVF,oXF)
}
var cYF=_mz(z,'mall-sales-item-discount',['multiple',-1,'discount',19],[],oRF,bQF,gg)
_(fUF,cYF)
cVF.wxXCkey=1
cVF.wxXCkey=3
_(xSF,fUF)
return xSF
}
tOF.wxXCkey=4
_2z(z,12,ePF,e,s,gg,tOF,'item','idx','{{ discountId }}')
}
xEF.wxXCkey=1
xEF.wxXCkey=3
xEF.wxXCkey=3
_(bCF,oDF)
}
bCF.wxXCkey=1
bCF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-sales/mall-sales.wxml'] = [$gwx24_XC_8, './shopping/components/mall-sales/mall-sales.wxml'];else __wxAppCode__['shopping/components/mall-sales/mall-sales.wxml'] = $gwx24_XC_8( './shopping/components/mall-sales/mall-sales.wxml' );
	;__wxRoute = "shopping/components/mall-sales/mall-sales";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/mall-sales/mall-sales.js";define("shopping/components/mall-sales/mall-sales.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../utils/request.js"),t=require("../../utils/util.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),i=getApp(),s=i.lx,a="/shopping/getMallPoiDiscount";Component({properties:{shopOptions:{type:Object,observer:"_shopOptionsChange"},moduleConfig:{type:Object}},data:{poiId:"",showModule:!1,discountList:[]},ready:function(){},methods:{_shopOptionsChange:function(o){var t=o&&o.poiId,e=i.globalData.cityId||0;this.getSalesInfo(t,e)},getSalesInfo:function(e,i){var n=this;if(e){var p={mtShopId:e,mtShopIdL:e,cityId:i,token:getApp().globalData.token?getApp().globalData.token:""};(0,o.mtRequest)({url:o.MAPIhost+a,data:p}).then((function(o){if(o&&o.data&&200===o.data.code&&o.data.msg){var i=o.data.msg||{},a=i.discountList,p=i.moreJumpUrl,r=i.moreText,u=i.showMore;a&&a.length&&(n.setData({poiId:e,showModule:!0,discountList:a,moreJumpUrl:p,moreText:r,showMore:u}),s.moduleView("b_shopping_haegv5y6_mv",{poi_id:e,shopuuid:"",custom:{count:a.length}}),u&&s.moduleView("b_shopping_i54nh1mh_mv",{poi_id:e,shopuuid:"",custom:{count:3}}))}else o&&o.data&&401===o.data.code?(0,t.reLogin)(e):console.error("商场优惠模块信息错误")})).catch((function(o){console.error("商场优惠模块 error : ",o)}))}},goToUrl:function(o){this.data.showMore&&s.moduleClick("b_shopping_i54nh1mh_mc",{poi_id:this.data.poiId,shopuuid:"",custom:{count:3}}),e.navigateTo({url:o.currentTarget.dataset.url})}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/mall-sales/mall-sales.js'});require("shopping/components/mall-sales/mall-sales.js");