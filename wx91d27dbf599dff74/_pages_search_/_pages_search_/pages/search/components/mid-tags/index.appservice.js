$gwx29_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_12 || [];
function gz$gwx29_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'floor']],[3,'floor_name']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_12=true;
var x=['./pages/search/components/mid-tags/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_12_1()
var c8H=_v()
_(r,c8H)
if(_oz(z,0,e,s,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/mid-tags/index.wxml'] = [$gwx29_XC_12, './pages/search/components/mid-tags/index.wxml'];else __wxAppCode__['pages/search/components/mid-tags/index.wxml'] = $gwx29_XC_12( './pages/search/components/mid-tags/index.wxml' );
	;__wxRoute = "pages/search/components/mid-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/mid-tags/index.js";define("pages/search/components/mid-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../common/js/base"),r=require("../../list/managers/report.manager"),i=require("../../list/stores/filter.store"),a=require("../../constants/ptag"),o={props:{floor:{type:Object,value:{}},listMode:{type:Number,value:1},keyword:{type:String,value:""},openSilverHair:{type:Boolean,value:!1}},methods:{onTap:function(e){var t=e.currentTarget.dataset.tagIndex,o=this.floor||{},s=o.tag_list,d=o.order,n=o.index,c=o.iType,m=s&&s[t],p=this.keyword||"";if(m){var l="",_=(m.tagtype||"").split("|")[0];switch(console.log("euwiiroe",_),_){case"recall_tag":this.$emit("mid-search",{cmd:"refresh",key:m.tagquery,ptag:a.CLICK_MID_TAG});break;case"brd_word":if(!(l=m.tagvalue.match(/brand,,([^;]*)/))||!l[1])break;this.$emit("mid-filter",{cmd:"edit",type:"brand",key:"brand",value:l[1],name:l[1],tagname:m.tagname}),this.$emit("mid-filter",{cmd:"confirm"});break;case"prd_word":if(!(l=m.tagvalue.match(/(cid1|cid2|catid),L(\d+)M\d+/))||!l[1]||!l[2])break;this.$emit("mid-filter",{cmd:"edit",type:"category",key:l[1],value:l[2],name:m.tagname,tagname:m.tagname}),this.$emit("mid-filter",{cmd:"confirm"});break;case"attr_word":if(!(l=m.tagvalue.match(/expand_name,([^:@^]*)(?:::|@@)([^^;]*)/))||!l[1]||!l[2])break;this.$emit("mid-filter",{cmd:"edit",type:"expand_name/"+l[2],key:"expand_name/"+l[2],value:l[1],name:m.tagname,tagname:m.tagname}),this.$emit("mid-filter",{cmd:"confirm"})}(0,r.reportClick)("CLICK_MIDDLE_TAG_"+(n+1),{index:n+1,type:c,listMode:this.listMode,sort_type:(0,i.genSortType)()},{eparam:m.tagname+"_"+d+"_"+this.listMode}),(0,r.reportClick)("W_jdgwxcx_searchresult_ProductListRecText",{},{eparam:{SubPage:"ProductList",floorid:this.floor.order,keyWord:p,showWord:m.tagname,positionid:t+1},pageId:"W_jdgwxcx_searchresult"})}}},ready:function(){var e=this;this._exposure=function(){var a=e.floor||{},o=a.floor_name,s=a.floor_position,d=a.iType,n=a.index;e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,t.observe)(e,".mid-tags",function(){(0,r.reportExposure)("EXPOSE_MIDDLE_TAG_"+(n+1),{index:n+1,type:d,listMode:e.listMode,sort_type:(0,i.genSortType)()},{}),(0,r.reportExposure)("W_jdgwxcx_searchresult_ProductListRecTextexpo",{},{eparam:{SubPage:"ProductList",keyWord:e.keyword,AssociativeWord:o,positionid:parseInt(s)+1},pageId:"W_jdgwxcx_searchresult"})})},this._exposure()},detached:function(){this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new e.WqComponent(o,"mid-tags");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/mid-tags/index.js'});require("pages/search/components/mid-tags/index.js");