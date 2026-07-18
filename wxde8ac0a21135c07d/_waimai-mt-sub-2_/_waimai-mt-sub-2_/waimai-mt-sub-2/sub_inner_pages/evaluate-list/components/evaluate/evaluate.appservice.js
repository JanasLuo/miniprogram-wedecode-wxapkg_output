$gwx67_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_87 || [];
function gz$gwx67_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'evaluate-content'])
Z([3,'32rpx'])
Z([3,'onPoiClick'])
Z([3,'onPoiView'])
Z([[7],[3,'head']])
Z([3,'onImageError'])
Z([3,'onClickUnfold'])
Z([[7],[3,'body']])
Z([3,'onDeleteComment'])
Z([3,'onOpenInput'])
Z([[6],[[7],[3,'prop']],[3,'can_additional']])
Z([[6],[[7],[3,'prop']],[3,'is_anonymous']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_87=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_87_1()
var tUMB=_mz(z,'view',['class',0,'skullPaddingBottom',1],[],e,s,gg)
var eVMB=_mz(z,'evaluate-head',['bind:onPoiClick',2,'bind:onPoiView',1,'data',2],[],e,s,gg)
_(tUMB,eVMB)
var bWMB=_mz(z,'evaluate-body',['bind:imageerror',5,'bind:unfold',1,'data',2],[],e,s,gg)
_(tUMB,bWMB)
var oXMB=_mz(z,'evaluate-footer',['binddelete',8,'bindopeninput',1,'canAdditional',2,'isAnonymous',3],[],e,s,gg)
_(tUMB,oXMB)
_(r,tUMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.wxml'] = [$gwx67_XC_87, './waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.wxml'] = $gwx67_XC_87( './waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.js";define("waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../waimai-mt/mt-app-adaptor.js"),e=t.Component,i=t.wx,n=t.getApp,o=require("../../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js")),a=require("../../../../../waimai-mt/utils/format-time.js"),m=require("./compare.js"),r=n().globalData.system.screenWidth;e({properties:{prop:{type:Object,value:{},observer:function(t){this.propChange(t)}}},data:{head:{},body:{},picture_msg:"",picture_msg_title:"",picture_msg_url:""},methods:{propChange:function(t){var e=this,i=t||this.data.prop,n=i.poi_name,o=i.poi_pic_url,r=i.comment_time,s=i.satisfaction,_=i.order_comment_score,c=i.quality_score,d=i.pack_score,p=i.comment_labels_object,u=i.comment_source_type,l=i.delivery_comment_show,h=i.comment,g=i.comment_pics,v=i.praise_food_tip,f=i.add_comment_list,y=i.picture_msg,b=i.picture_msg_title,C=i.picture_msg_url,w=(p||[]).map((function(t){return t.content})),E=(g||[]).map((function(t){return t.url}));this.MAX_CONTENT_LENGTH=this.getMaxContentWidth(192,6),this.MAX_POI_LENGTH=this.getMaxContentWidth(216,6),this.MAX_USER_LENGTH=this.getMaxContentWidth(204,6);var M=this.getRealCommentWidth(h,28)<=this.MAX_CONTENT_LENGTH,T=(f||[]).sort(m("time"));T.forEach((function(t){t.isFull=e.getRealCommentWidth(t.content,24)<=(1===t.type?e.MAX_USER_LENGTH:e.MAX_POI_LENGTH),t.time=a(t.time,"yyyy.MM.dd")}));var R=a(r,"yyyy.MM.dd");this.setData({head:{poi_name:n,poi_pic_url:o,comment_time:R,satisfaction:s,order_comment_score:_,quality_score:c,pack_score:d,comment_labels:w,comment_source_type:u,delivery_comment_show:l},body:{comment:h,comment_pics:g,praise_food_tip:v.replace(/,/g,"，"),add_comment_list:T,commentIsFull:M,imgUrls:E},picture_msg:y,picture_msg_title:b,picture_msg_url:C})},getMaxContentWidth:function(t,e){var i=r-t*(r/750);return Math.round(i*e)},getRealCommentCount:function(t){void 0===t&&(t="");var e=t.split("").filter((function(t){return/[\w,.]/.test(t)})).length;return t.length-e/2.5},getRealCommentWidth:function(t,e){void 0===t&&(t="");var n=e*(r/750);if(i.createCanvasContext){var o=i.createCanvasContext("myCanvas");return o.setFontSize(n),o.measureText(t).width}return this.getRealCommentCount(t)*n},onPoiView:function(){var t=this.data.prop.poi_id;this.triggerEvent("poiView",{poi_id:t})},onPoiClick:function(){var t=this.data.prop,e=t.poi_id,i=t.scheme,n=t.biz_type,o=t.poi_id_str;this.triggerEvent("poiClick",{poi_id:e,scheme:i,biz_type:n,poi_id_str:o})},onClickUnfold:function(t){var e=t.detail.type;if("commentIsFull"===e){var i;this.setData(((i={})["body.commentIsFull"]=!0,i))}else{var n=this.data.body,a=n.add_comment_list;a.find((function(t){return t.type===e})).isFull=!0,this.setData({body:(0,o.default)({},n,{add_comment_list:a})})}},onImageError:function(t){var e=t.detail.index,i=this.data.body,n=i.comment_pics,a=i.imgUrls;n[e].thumbnail_url="https://p0.meituan.net/travelcube/c9d15ec3d5cd82771599d76d957a9fa36431.png",a[e]="https://p0.meituan.net/travelcube/ec76e69d18552abb4c17c255f9c8940611529.png",this.setData({body:(0,o.default)({},this.data.body,{comment_pics:n,imgUrls:a})})},onOpenInput:function(){var t=this.data.prop,e=t.can_additional,i=t.disable_additional_msg,n=t.wm_comment_id;this.triggerEvent("comment",{can_additional:e,disable_additional_msg:i,wm_comment_id:n})},onDeleteComment:function(){var t=this.data.prop,e=t.wm_comment_id,i=t.poi_id,n=t.poi_id_str;this.triggerEvent("delete",{wm_comment_id:e,poi_id:i,poi_id_str:n})},jumpWebView:function(){i.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&redirectUrl="+encodeURIComponent(this.data.picture_msg_url||"https://i.waimai.meituan.com/node/comment/commentrule")+"&onHideRemain=true"})},closeRules:function(){var t=this.data.prop.wm_comment_id;this.triggerEvent("closeInvalid",{wm_comment_id:t})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.js'});require("waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/evaluate/evaluate.js");