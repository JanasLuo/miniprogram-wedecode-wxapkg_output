$gwx29_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_24 || [];
function gz$gwx29_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'category']],[[6],[[7],[3,'category']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_24=true;
var x=['./pages/search/components/top-category-new/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_24_1()
var o8L=_v()
_(r,o8L)
if(_oz(z,0,e,s,gg)){o8L.wxVkey=1
}
o8L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-category-new/index.wxml'] = [$gwx29_XC_24, './pages/search/components/top-category-new/index.wxml'];else __wxAppCode__['pages/search/components/top-category-new/index.wxml'] = $gwx29_XC_24( './pages/search/components/top-category-new/index.wxml' );
	;__wxRoute = "pages/search/components/top-category-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/top-category-new/index.js";define("pages/search/components/top-category-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../list/managers/report.manager"),r=require("../../common/js/base.js"),a={props:{category:{type:Array,value:[]},keyword:{type:String,value:""}},data:{current:0,scrollLeft:0},created:function(){var e=this;r.event.on("top-categroy-rendered",function(){e.reportTopCategoryExposure()})},methods:{reportTopCategoryExposure:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(this.category&&this.category.length&&this.category[r]&&this.category[r].GroupName&&this.category[r].PicTagItems&&this.category[r].PicTagItems.length){var a=[];this.category[r].PicTagItems.map(function(t,o){var i={SubPage:"ProductList",third_product_category:"",third_category_name:"",positionid:"",keyWord:e.keyword,Category_tab_name:e.category[r].GroupName},c=(t.tagvalue||"").match(/([^,]+),L(\d+)M(\d+)/);c&&c[2]&&(i.third_product_category=c[2],i.third_category_name=t.tagname,i.positionid=o+1,a.push(i))}),a.length>0&&(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListCategoryexpo",{},{eparam:a,pageId:"W_jdgwxcx_searchresult"})}},onTabTap:function(e){var t=this,r=e.currentTarget.dataset.index;this.current=r,this.scrollLeft=Math.random(),this.$nextTick(function(){t.reportTopCategoryExposure(r)})},onTap:function(e){var r=e.currentTarget.dataset.index,a=this.category[this.current]||{},o=a.PicTagItems&&a.PicTagItems[r]||{},i=this.keyword||"",c=o.mode,s=(o.tagvalue||"").match(/([^,]+),L(\d+)M(\d+)/);if(s&&s[1]&&s[2]){if(1==c)this.$emit("top-search",{cmd:"refresh",key:o.requery});else{var n=-1!=["cid1","cid2","catid"].indexOf(s[1])?"category":"virtual";this.$emit("top-filter",{cmd:"edit",type:n,key:s[1],value:s[2],name:o.tagname,tagname:o.tagname}),this.$emit("top-filter",{cmd:"confirm"})}var g={three_category:s[2],keyWord:i,SubPage:"ProductList",positionid:r+1,Category_tab_name:a.GroupName};(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListCategory",{},{eparam:g,pageId:"W_jdgwxcx_searchresult"})}}}};new e.WqComponent(a,"top-category-new");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/top-category-new/index.js'});require("pages/search/components/top-category-new/index.js");