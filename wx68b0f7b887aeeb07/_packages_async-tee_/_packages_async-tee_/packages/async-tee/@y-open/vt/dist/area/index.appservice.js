$gwx62_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_2 || [];
function gz$gwx62_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'active-class'])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z(z[2])
Z([[7],[3,'cancelButtonText']])
Z([3,'t-area__picker'])
Z([3,'column-class'])
Z([[7],[3,'displayColumns']])
Z([[7],[3,'confirmButtonText']])
Z([3,'picker'])
Z([[9],[[9],[[8],'change',[[8],'en',[1,'onChange']]],[[8],'confirm',[[8],'en',[1,'onConfirm']]]],[[8],'cancel',[[8],'en',[1,'onCancel']]]])
Z([[7],[3,'itemHeight']])
Z([[7],[3,'loading']])
Z([1,true])
Z([[7],[3,'title']])
Z([3,'toolbar-class'])
Z([3,'name'])
Z([[7],[3,'visibleItemCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_2=true;
var x=['./packages/async-tee/@y-open/vt/dist/area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_2_1()
var oV=_mz(z,'a',['activeClass',0,'bind:_init',1,'bind:cancel',1,'bind:change',2,'bind:confirm',3,'cancelButtonText',4,'class',5,'columnClass',6,'columns',7,'confirmButtonText',8,'data-ref',9,'data-t',10,'itemHeight',11,'loading',12,'showToolbar',13,'title',14,'toolbarClass',15,'valueKey',16,'visibleItemCount',17],[],e,s,gg)
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-tee/@y-open/vt/dist/area/index.wxml'] = [$gwx62_XC_2, './packages/async-tee/@y-open/vt/dist/area/index.wxml'];else __wxAppCode__['packages/async-tee/@y-open/vt/dist/area/index.wxml'] = $gwx62_XC_2( './packages/async-tee/@y-open/vt/dist/area/index.wxml' );
	;__wxRoute = "packages/async-tee/@y-open/vt/dist/area/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-tee/@y-open/vt/dist/area/index.js";define("packages/async-tee/@y-open/vt/dist/area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("U0sZ",Object.assign({},require("~/v.js").modules,{U0sZ:function(e,t,s){s.r(t);var i=s("Fcif"),r={name:"t-area",props:{title:String,loading:Boolean,showToolbar:Boolean,cancelButtonText:{type:String,default:"取消"},confirmButtonText:{type:String,default:"确认"},visibleItemCount:{type:Number,default:6},itemHeight:{type:Number,default:44},value:String,areaList:{type:Object,default:()=>{}},columnsNum:{type:null,default:3},columnsPlaceholder:Array},logicData:()=>({columns:[{values:[]},{values:[]},{values:[]}]}),computed:{displayColumns(){return this.columns.slice(0,+this.columnsNum)},typeToColumnsPlaceholder(){var{columnsPlaceholder:e}=this;return{province:e[0]||"",city:e[1]||"",county:e[2]||""}}},watch:{areaList(){this.setValues()},value(e){this.code=e,this.setValues()}},mounted(){setTimeout(()=>{this.code=this.value,this.setValues()},200)},methods:{getPicker(){return this.$refs.picker},onCancel(e){this.emit("cancel",e)},onConfirm(e){var{index:t}=e,{value:s}=e;s=this.parseValues(s),this.emit("confirm",{value:s,index:t})},emit(e,t){t.values=t.value,delete t.value,this.$emit(e,t)},parseValues(e){var{columnsPlaceholder:t}=this;return e.map((e,s)=>!e||e.code&&e.name!==t[s]?e:Object(i.a)({},e,{code:"",name:""}))},onChange(e){var{index:t,picker:s,value:i}=e;this.code=i[t].code,this.setValues().then(()=>{this.$emit("change",{picker:s,values:this.parseValues(s.getValues()),index:t})})},getConfig(e){var{areaList:t}=this;return t&&t[e+"_list"]||{}},getList(e,t){if("province"!==e&&!t)return[];var{typeToColumnsPlaceholder:s}=this,i=this.getConfig(e),r=Object.keys(i).map(e=>({code:e,name:i[e]}));if(null!=t&&("9"===t[0]&&"city"===e&&(t="9"),r=r.filter(e=>0===e.code.indexOf(t))),s[e]&&r.length){var n="province"===e?"":"city"===e?"000000".slice(2,4):"000000".slice(4,6);r.unshift({code:""+t+n,name:s[e]})}return r},getIndex(e,t){var s="province"===e?2:"city"===e?4:6,i=this.getList(e,t.slice(0,s-2));"9"===t[0]&&"province"===e&&(s=1),t=t.slice(0,s);for(var r=0;r<i.length;r++)if(i[r].code.slice(0,s)===t)return r;return 0},setValues(){var e=this.getPicker();if(e){var t=this.code||this.getDefaultCode(),s=this.getList("province"),i=this.getList("city",t.slice(0,2)),r=[],n=[],{columnsNum:a}=this;return a>=1&&(r.push(e.setColumnValues(0,s,!1)),n.push(this.getIndex("province",t))),a>=2&&(r.push(e.setColumnValues(1,i,!1)),n.push(this.getIndex("city",t)),i.length&&"00"===t.slice(2,4)&&([{code:t}]=i)),3===a&&(r.push(e.setColumnValues(2,this.getList("county",t.slice(0,4)),!1)),n.push(this.getIndex("county",t))),Promise.all(r).catch(()=>{}).then(()=>e.setIndexes(n)).catch(()=>{})}},getDefaultCode(){var{columnsPlaceholder:e}=this;if(e.length)return"000000";var t=Object.keys(this.getConfig("county"));if(t[0])return t[0];var s=Object.keys(this.getConfig("city"));return s[0]?s[0]:""},getValues(){var e=this.getPicker();return e?this.parseValues(e.getValues().filter(e=>!!e)):[]},getDetail(){var e=this.getValues(),t={code:"",country:"",province:"",city:"",county:""};if(!e.length)return t;var s=e.map(e=>e.name);return t.code=e[e.length-1].code,"9"===t.code[0]?(t.country=s[1]||"",t.province=s[2]||""):(t.province=s[0]||"",t.city=s[1]||"",t.county=s[2]||""),t},reset(e){return this.code=e||"",this.setValues()}},ud:!0},n=s("9ZMt");t.default=n.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-tee/@y-open/vt/dist/area/index.js'});require("packages/async-tee/@y-open/vt/dist/area/index.js");