$gwx_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_39 || [];
function gz$gwx_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'module-floor'])
Z([[7],[3,'isLoadMore']])
Z([[2,'!'],[[7],[3,'isLoadMore']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_39=true;
var x=['./pages/home/home-consult/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_39_1()
var eZJ=_n('view')
_rz(z,eZJ,'class',0,e,s,gg)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,1,e,s,gg)){b1J.wxVkey=1
}
var o2J=_v()
_(eZJ,o2J)
if(_oz(z,2,e,s,gg)){o2J.wxVkey=1
}
b1J.wxXCkey=1
o2J.wxXCkey=1
_(r,eZJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/home-consult/index.wxml'] = [$gwx_XC_39, './pages/home/home-consult/index.wxml'];else __wxAppCode__['pages/home/home-consult/index.wxml'] = $gwx_XC_39( './pages/home/home-consult/index.wxml' );
	;__wxRoute = "pages/home/home-consult/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/home-consult/index.js";define("pages/home/home-consult/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/toConsumableArray"),i=t(require("../../login/util")),a=require("../../../api/index.js"),n=require("../../../util/miniReport").miniReport;Component({options:{},properties:{articleIdList:{type:Array,value:function(){return[]}},pitInfo:{type:Array,value:function(){return[]}},floorId:{type:Number||String,value:function(){return""}}},data:{infoList:[],infoClassId:[],pageSize:10,page:1,allLoaded:!1,isLoadMore:!0,tipObj:{title:"",subTitle:"",rightText:"",rightLink:""}},lifetimes:{attached:function(){this.setTitle(),this.init()}},methods:{setTitle:function(){var t={title:this.data.pitInfo[0].pictureName||"",subTitle:this.data.pitInfo[0].firstInterestPoint||"",rightText:this.data.pitInfo[0].secondInterestPoint||"",rightLink:this.data.pitInfo[0].pictureJumpUrl||""};this.setData({tipObj:t})},init:function(){var t=this;a.requestApi("excuteFassScript",{scriptScene:"HomePageDiseaseTagScript"},"POST").then((function(e){if(e&&e.data&&e.data.labelDTOList){var i=e.data.labelDTOList,a=[],n=i.map((function(t){return a.push(t.id),{id:[t.id],labelName:t.labelName}}));n.unshift({id:a,labelName:"全部"}),t.setData({infoClassList:n,infoClassId:n[0].id,page:1},(function(){t.getInfoList(t.data.infoClassId,1)}))}}))},getInfoList:function(t,i){var n=this;a.requestApi("excuteFassScript",{scriptScene:"HomePageArticleScript",labelIds:t,page:i,pageSize:n.data.pageSize},"POST").then((function(t){if(t&&t.data&&t.data.lableDTOList){var a=t.data.lableDTOList;n.setData({infoList:1===i?a:[].concat(e(n.data.infoList),e(a)),allLoaded:!0},(function(){a.length<n.data.pageSize&&n.setData({isLoadMore:!1})}))}}))},pullUpLoading:function(){var t=this,e=t.data,i=e.isLoadMore,a=e.infoClassId;i&&t.setData({page:t.data.page+1},(function(){t.getInfoList(a,t.data.page)}))},infoTagClick:function(t){var e=this,i=t.currentTarget.dataset,a=i.index,s=(i.id,i.tab);n("click",{eid:"MInternetHospitalXCX_Home_NewsTabMaterial",eparam:JSON.stringify({tabName:s,tabPos:a+1}),ext:{event_name:"内容tab下素材点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({tabName:s,tabPos:a+1}),click_type:1,is_order:"是",sku_position:"否"}}),this.setData({infoClassId:this.data.infoClassList[a].id,isLoadMore:!0,page:1},(function(){e.getInfoList(e.data.infoClassId,1)}))},LinkToArticle:function(t){var e=t.currentTarget.dataset,a=e.item,n=(e.index,wx.getStorageSync("articleIdList")||"[]"),s=JSON.parse(n),r=!0;s.forEach((function(t){t===a.articleId&&(r=!1)})),r&&(s.push(a.articleId),s.length>1e3&&s.shift());var o=JSON.stringify(s);wx.setStorageSync("articleIdList",o),this.setData({articleIdList:s});var l="https://hlc.m.jd.com/patientArticle/".concat(a.articleId);i.default.navigateToH5({page:l})}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/home-consult/index.js'});require("pages/home/home-consult/index.js");