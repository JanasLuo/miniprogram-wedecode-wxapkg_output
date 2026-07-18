$gwx35_XC_179=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_179 || [];
function gz$gwx35_XC_179_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_179_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_179_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_179_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pad0'])
Z([[7],[3,'reset']])
Z([[7],[3,'scrollTop']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_179_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_179_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_179=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_179=true;
var x=['./hotel/pages/orders/orders.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_179_1()
var oXEE=_mz(z,'order-list',['className',0,'reset',1,'scrollTop',1],[],e,s,gg)
_(r,oXEE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_179";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_179();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/orders/orders.wxml'] = [$gwx35_XC_179, './hotel/pages/orders/orders.wxml'];else __wxAppCode__['hotel/pages/orders/orders.wxml'] = $gwx35_XC_179( './hotel/pages/orders/orders.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/pages/orders/orders.wxss'] = setCssToHead([".",[1],"orders-contain{padding-top:0}\n.",[1],"bill{background-color:#fff;border-bottom:",[0,1]," solid #e5e5e5;padding:",[0,20]," ",[0,24]," ",[0,16],"}\n.",[1],"bill.",[1],"bill-hover{background:hsla(0,0%,96%,.5)}\n.",[1],"bill:first-child{border-top:",[0,1]," solid #e5e5e5}\n.",[1],"bill .",[1],"image{align-self:flex-start;height:",[0,72],";margin-right:",[0,16],";width:",[0,72],"}\n.",[1],"bill .",[1],"image wx-image{border-radius:",[0,4],";height:100%;width:100%}\n.",[1],"bill .",[1],"infos{color:#999;font-size:",[0,26],"}\n.",[1],"bill .",[1],"infos .",[1],"title{color:#333;font-size:",[0,32],";line-height:",[0,40],"}\n.",[1],"bill .",[1],"infos .",[1],"status{color:#06c1ae;margin-left:1em}\n.",[1],"bill .",[1],"infos .",[1],"info-item{height:",[0,36],";line-height:",[0,36],";margin-top:",[0,6],"}\n.",[1],"bill .",[1],"infos .",[1],"info-item:last-child{margin-top:0}\n.",[1],"bill .",[1],"infos .",[1],"actions{align-self:flex-end}\n.",[1],"bill .",[1],"infos .",[1],"button{border:",[0,1]," solid;border-radius:",[0,4],";box-sizing:border-box;color:#cacaca;display:inline-block;height:",[0,52],";line-height:",[0,52],";margin-right:",[0,20],";min-width:",[0,128],";padding:0 .5em;text-align:center}\n.",[1],"bill .",[1],"infos .",[1],"button:last-child{margin-right:0}\n.",[1],"bill .",[1],"infos .",[1],"button.",[1],"primary{color:#ffb659}\n.",[1],"loadmore{color:#999;font-size:",[0,26],";padding:",[0,20],";text-align:center}\n.",[1],"formid-class{position:relative}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./hotel/pages/orders/orders.wxss:1:304)",{path:"./hotel/pages/orders/orders.wxss"});
}