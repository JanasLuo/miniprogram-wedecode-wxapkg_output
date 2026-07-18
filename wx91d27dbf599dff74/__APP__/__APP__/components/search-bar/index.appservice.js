$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSearch'])
Z([3,'searchbar-box'])
Z([[7],[3,'cssStyle']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'iconLeft']],[[6],[[7],[3,'iconLeft']],[3,'visible']]],[[6],[[7],[3,'iconLeft']],[3,'url']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'iconRight']],[[6],[[7],[3,'iconRight']],[3,'visible']]],[[6],[[7],[3,'iconRight']],[3,'url']]])
Z([[2,'&&'],[[7],[3,'btnSearch']],[[6],[[7],[3,'btnSearch']],[3,'visible']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/search-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var o2D=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,3,e,s,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,4,e,s,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(o2D,t5D)
if(_oz(z,5,e,s,gg)){t5D.wxVkey=1
}
l3D.wxXCkey=1
a4D.wxXCkey=1
t5D.wxXCkey=1
_(r,o2D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/search-bar/index.wxml'] = [$gwx_XC_0, './components/search-bar/index.wxml'];else __wxAppCode__['components/search-bar/index.wxml'] = $gwx_XC_0( './components/search-bar/index.wxml' );
	;__wxRoute = "components/search-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/search-bar/index.js";define("components/search-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../bases/component.js"),t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("@base/cookie")),a=require("../../common/navigator.js"),r=require("../../common/request/request.js"),s=require("../../api/Ptag/report_manager"),i=2==t.get("wxapp_type"),o={visible:!0,url:"",style:""},n="https://img12.360buyimg.com/img/s30x30_jfs/t1/117203/25/2331/969/5ea15c3eE7d02e947/9385f2c08cf27555.png",c=Object.assign({},o,{url:n}),p=Object.assign({},o),d=i?"搜索全站商品":"搜索京东商品",h=void 0,l={JX:"1",JD:"2",FACTORY:"3",VIDEO:"4",PRODUCER:"5",OFFICIAL:"8"};new e.JDComponent({properties:{ptag:{type:String,value:""},from:{type:String,value:""},cssStyle:{type:String,value:""},icon:{type:String,value:n},iconLeft:{type:Object},iconRight:{type:Object},photoSearch:{type:Object,value:{visible:!1,style:"",ptag:""}},btnSearch:{type:Object,value:{visible:!1,style:"",text:"",ptag:""}},placeholder:{type:String,value:d},useDarkText:{type:Boolean,value:!1},delay:{type:Number,value:5e3},skuid:{type:String,value:""},tab:{type:String,value:""}},data:{_darkItem:"",text:""},observers:{_darkItem:function(e){this.setData({text:e.showWord||e.realWord})}},methods:{onSearch:function(){var e=i?"/pages/search_pg/index/index":"/pages/search/list/list",t=this.data._darkItem||{},r=t.showWord,s=void 0===r?"":r,o=t.realWord,n=void 0===o?"":o,c=t.config,p={searchname:n+"^"+s+"^"+(void 0===c?"":c)+"^^"+(this._abver||""),from:this.data.from||""},d=this.data.ptag;d&&(p.ptag=d,this.$report(d,{isgetsz:this.data.text==this.data.placeholder?3:2,from:this.data.from||"",abver:this._abver||""}));var h=l[this.data.tab];h&&(p.tab=h),(0,a.goto)(e,p)},onPhotoSearch:function(){var e=(this.data||{}).photoSearch;if(e&&e.visible){var t={};e.ptag&&(t.ptag=e.ptag,this.$report(e.ptag,{isgetsz:this.data.text==this.data.placeholder?3:2,from:this.data.from||"",abver:this._abver||""}));var r=function(e){e&&(t.filepath=e,(0,a.goto)("/pages/search_photo/result/result",t))};wx.showActionSheet({itemList:["拍摄","从手机相册选择","从微信聊天选择"],success:function(e){if(e)switch(parseInt(e.tapIndex)){case 0:wx.chooseImage({count:1,sizeType:["compressed"],sourceType:["camera"],success:function(e){return r(e&&e.tempFilePaths&&e.tempFilePaths[0])}});break;case 1:wx.chooseImage({count:1,sizeType:["compressed"],sourceType:["album"],success:function(e){return r(e&&e.tempFilePaths&&e.tempFilePaths[0])}});break;case 2:wx.chooseMessageFile({count:1,type:"image",success:function(e){return r(e&&e.tempFiles&&e.tempFiles[0]&&e.tempFiles[0].path)}})}}})}else this.onSearch()},_getDarkText:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",i="//wq.jd.com/commodity/jxdarkword/jxwadarkword?from="+a;return t&&(i="//wq.jd.com/commodity/jxdarkword/sxdarkword?skuid="+t),r.request.get({url:i,dataType:"json"}).then(function(t){var r=t.body;if(!r||0!=r.code)return Promise.reject();e._abver=r.abver||"";var i=r.data||[];if(1==i.length)e.setData({_darkItem:i[0]}),s.ReportManager.addPtagExposure("138907.22.1",{isgetsz:2,from:a,abver:e._abver});else if(i.length>1){!function t(a,r){e.setData({_darkItem:i[r]}),h=e.$setTimeout(function(){t(a,(r+1)%a.length)},parseInt(e.data.delay)||5e3)}(i,0),s.ReportManager.addPtagExposure("138907.22.1",{isgetsz:2,from:a,abver:e._abver})}else e.setData({text:e.data.placeholder}),s.ReportManager.addPtagExposure("138907.22.1",{isgetsz:3,from:a,abver:e._abver})}).catch(function(){e.setData({text:e.data.placeholder}),s.ReportManager.addPtagExposure("138907.22.1",{isgetsz:3,from:a,abver:""})})}},attached:function(){var e={},t=this.data||{},a=t.useDarkText,r=t.skuid,s=t.from,i=t.placeholder,o=t.iconLeft,n=t.iconRight,d=t.icon,h=t.photoSearch,l=t.btnSearch;a?this._getDarkText(r,s):Object.assign(e,{text:i}),l&&l.visible&&Object.assign(e,{btnSearch:{visible:l.visible||!1,style:l.style||"",text:l.text||"搜索",ptag:l.patg}});var u=void 0;h&&h.visible&&(u={visible:!0,url:"https://img12.360buyimg.com/img/s36x36_jfs/t1/185037/16/1184/1152/6088fd07E853ceaf4/9edd6f03910a7773.png",style:"width: 18px; height: 18px; padding: 6px 10px; "+(l&&l.visible?"":"margin-right: -15px;")+(h.style||"")}),Object.assign(e,{iconLeft:Object.assign({},c,o,{url:o&&o.url||d||""}),iconRight:Object.assign({},p,n,u)}),this.setData(e)},detached:function(){this.$clearTimeout(h)}});
},{isPage:false,isComponent:true,currentFile:'components/search-bar/index.js'});require("components/search-bar/index.js");