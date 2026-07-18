$gwx46_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_76 || [];
function gz$gwx46_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'nodes']],[3,'length']]])
Z([3,'parserTitle'])
Z([3,'top'])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'loadingImg']])
Z([[7],[3,'nodes']])
Z([a,[[2,'?:'],[[7],[3,'selectable']],[1,'user-select:text;-webkit-user-select:text;'],[1,'']],[[7],[3,'showAm']]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_76=true;
var x=['./pepper/pages/goodDetail/components/parser/parser.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_76_1()
var oRKB=_v()
_(r,oRKB)
if(_oz(z,0,e,s,gg)){oRKB.wxVkey=1
var cSKB=_n('slot')
_rz(z,cSKB,'name',1,e,s,gg)
_(oRKB,cSKB)
}
var oTKB=_mz(z,'trees',['class',2,'lazyLoad',1,'loading',2,'nodes',3,'style',4],[],e,s,gg)
_(r,oTKB)
oRKB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/components/parser/parser.wxml'] = [$gwx46_XC_76, './pepper/pages/goodDetail/components/parser/parser.wxml'];else __wxAppCode__['pepper/pages/goodDetail/components/parser/parser.wxml'] = $gwx46_XC_76( './pepper/pages/goodDetail/components/parser/parser.wxml' );
	;__wxRoute = "pepper/pages/goodDetail/components/parser/parser";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/goodDetail/components/parser/parser.js";define("pepper/pages/goodDetail/components/parser/parser.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),e=require("./data"),i={},n=require("./libs/MpHtmlParser.js"),s=t.getFileSystemManager&&t.getFileSystemManager();Component({options:{pureDataPattern:/^[acdgtu]|W/,multipleSlots:!0},data:{nodes:[]},properties:{html:{type:String,observer:function(t){t&&this.setContent(t)}},autopause:{type:Boolean,value:!0},autoscroll:Boolean,autosetTitle:{type:Boolean,value:!0},compress:Number,domain:String,lazyLoad:Boolean,loadingImg:String,selectable:Boolean,tagStyle:Object,showWithAnimation:Boolean,useAnchor:Boolean,useCache:Boolean},relations:{"../parser-group/parser-group":{type:"ancestor"}},created:function(){e.setInstance(this),this.imgList=[],this.imgList.setItem=function(e,i){var n=this;if(e&&i){if(0==i.indexOf("http")&&this.includes(i)){for(var a,r="",o=0;(a=i[o])&&("/"!=a||"/"==i[o-1]||"/"==i[o+1]);o++)r+=Math.random()>.5?a.toUpperCase():a;return r+=i.substr(o),this[e]=r}if(this[e]=i,i.includes("data:image")){var l=i.match(/data:image\/(\S+?);(\S+?),(.+)/);if(!l)return;var c="".concat(t.env.USER_DATA_PATH,"/").concat(Date.now(),".").concat(l[1]);s&&s.writeFile({filePath:c,data:l[3],encoding:l[2],success:function(){return n[e]=c}})}}},this.imgList.each=function(t){for(var e=0,i=this.length;e<i;e++)this.setItem(e,t(this[e],e,this))}},detached:function(){e.setInstance(null),this.imgList.each((function(e){e&&e.includes(t.env.USER_DATA_PATH)&&s&&s.unlink({filePath:e})})),clearInterval(this._timer)},methods:{in:function(t){t.page&&t.selector&&t.scrollTop&&(this._in=t)},navigateTo:function(e){var i=this;if(!this.data.useAnchor)return e.fail&&e.fail("Anchor is disabled");var n=(this._in?this._in.page:this).createSelectorQuery().select((this._in?this._in.selector:".top")+(e.id?">>>#"+e.id:"")).boundingClientRect();this._in?n.select(this._in.selector).fields({rect:!0,scrollOffset:!0}):n.selectViewport().scrollOffset(),n.exec((function(n){if(!n[0])return i.group?i.group.navigateTo(i.i,e):e.fail&&e.fail("Label not found");var s=n[1].scrollTop+n[0].top-(n[1].top||0)+(e.offset||0);if(i._in){var a={};a[i._in.scrollTop]=s,i._in.page.setData(a)}else t.pageScrollTo({scrollTop:s});e.success&&e.success()}))},getText:function(){for(var t,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data.nodes,i="",n=0;t=e[n++];)if("text"==t.type)i+=t.text.replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");else if("br"==t.type)i+="\n";else{var s="p"==t.name||"div"==t.name||"tr"==t.name||"li"==t.name||"h"==t.name[0]&&t.name[1]>"0"&&t.name[1]<"7";s&&i&&"\n"!=i[i.length-1]&&(i+="\n"),t.children&&(i+=this.getText(t.children)),s&&"\n"!=i[i.length-1]?i+="\n":"td"!=t.name&&"th"!=t.name||(i+="\t")}return i},getVideoContext:function(t){if(!t)return this.videoContexts;for(var e=this.videoContexts.length;e--;)if(this.videoContexts[e].id==t)return this.videoContexts[e]},setContent:function(e,s){var a,r=this,o=new n(e,this.data);if(this.data.useCache){var l=function(t){for(var e=t.length,i=5381;e--;)i+=(i<<5)+t.charCodeAt(e);return i}(e);i[l]?a=i[l]:i[l]=a=o.parse()}else a=o.parse();this.triggerEvent("parse",a);var c={};if(s)for(var h=this.data.nodes.length,d=a.length;d--;)c["nodes[".concat(h+d,"]")]=a[d];else c.nodes=a;this.showWithAnimation&&(c.showAm="animation: show .5s"),this.setData(c,(function(){r.triggerEvent("load")})),a.title&&this.data.autosetTitle&&t.setNavigationBarTitle({title:a.title}),this.imgList.length=0,this.videoContexts=[],this.checkElementsAndIfFinish()},checkElementsAndIfFinish:function(){for(var e,i,n=this,s=this.selectAllComponents(".top,.top>>>._node"),a=0;e=s[a++];){e.top=this;for(var r,o=0;r=e.data.nodes[o++];)if(!r.c)if("img"==r.name)this.imgList.setItem(r.attrs.i,r.attrs["original-src"]||r.attrs.src);else if("video"==r.name||"audio"==r.name){var l;(l="video"==r.name?t.createVideoContext(r.attrs.id,e):e.selectComponent("#"+r.attrs.id))&&(l.id=r.attrs.id,this.videoContexts.push(l))}}clearInterval(this._timer),this._timer=setInterval((function(){n.createSelectorQuery().select(".top").boundingClientRect((function(t){t&&(n.rect=t,t.height==i&&(n.triggerEvent("ready",t),clearInterval(n._timer)),i=t.height)})).exec()}),350)}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/goodDetail/components/parser/parser.js'});require("pepper/pages/goodDetail/components/parser/parser.js");