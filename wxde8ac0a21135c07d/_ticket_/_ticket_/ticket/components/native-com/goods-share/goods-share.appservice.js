$gwx78_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_31 || [];
function gz$gwx78_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_31=true;
var x=['./ticket/components/native-com/goods-share/goods-share.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/goods-share/goods-share.wxml'] = [$gwx78_XC_31, './ticket/components/native-com/goods-share/goods-share.wxml'];else __wxAppCode__['ticket/components/native-com/goods-share/goods-share.wxml'] = $gwx78_XC_31( './ticket/components/native-com/goods-share/goods-share.wxml' );
	;__wxRoute = "ticket/components/native-com/goods-share/goods-share";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/goods-share/goods-share.js";define("ticket/components/native-com/goods-share/goods-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../common/tool/img-filter.js");var i=((t=require("../../../controller/index"))&&t.__esModule?t:{default:t}).default.getInstance();Component({properties:{type:{type:Number,value:1},info:{type:Object,value:{},observer:function(){1===this.data.type&&this.formatInfoForPoi(),2===this.data.type&&this.formatInfoForDeal()}},poiId:{type:String,value:"",observer:function(){1===this.data.type&&this.formatInfoForPoi(),2===this.data.type&&this.formatInfoForDeal()}},shopuuid:{type:String,value:"",observer:function(){1===this.data.type&&this.formatInfoForPoi(),2===this.data.type&&this.formatInfoForDeal()}},source:{type:String,value:""}},data:{product:{}},methods:{mergeCommonInfo:function(t){var e={category_list:["景点"],brand_info:{name:this.getAppName(),logo:"https://p1.meituan.net/travelcube/45754976604773b9d6dbfe3a959d67e814338.png"}};return Object.assign(t,e)},getAppName:function(){var t=i.get("source");return"weChat_dp"===t?"大众点评":"weChat_mt"===t?"美团":"美团门票"},getPath:function(t){var e=i.get("source");return"weChat_dp"===e?"/packages/trip"+t:"weChat_mt"===e?"/ticket"+t:t},formatInfoForPoi:function(){var t=this.data.info,e={item_code:String(this.data.poiId||this.data.shopuuid),title:t.name||"",desc:t.introduction||"",image_list:[t.frontImage],src_mini_program_path:this.getPath("/mpvue-pages/pages/poi/poi?poiId="+this.data.poiId+"&shopuuid="+this.data.shopuuid),sku_list:[{sku_id:String(this.data.poiId||this.data.shopuuid),price:100*t.lowestPrice||0,original_price:100*t.lowestPrice||0,status:1,poi_list:[{longitude:t.longitude,latitude:t.latitude,business_name:this.getAppName(),branch_name:t.name,address:t.address}]}]};this.setData({product:this.mergeCommonInfo(e)})},formatInfoForDeal:function(){var t=this.data.info,i={item_code:String(t.id),title:t.brandname||"",desc:t.coupontitle||"",image_list:[(0,e.fitImg)(t.imgurl)],src_mini_program_path:this.getPath("/mpvue-pages/pages/poi/poi?poiId="+this.data.poiId+"&shopuuid="+this.data.shopuuid),sku_list:[{sku_id:String(t.id),price:100*t.price||0,original_price:100*t.value||0,status:1,poi_list:[{longitude:t.poiInfo&&t.poiInfo.lng,latitude:t.poiInfo&&t.poiInfo.lat,business_name:this.getAppName(),branch_name:t.brandname,address:""}]}]};this.setData({product:this.mergeCommonInfo(i)})},emptyFunc:function(){"weak"===this.data.source&&this.triggerEvent("clickShare")}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/goods-share/goods-share.js'});require("ticket/components/native-com/goods-share/goods-share.js");