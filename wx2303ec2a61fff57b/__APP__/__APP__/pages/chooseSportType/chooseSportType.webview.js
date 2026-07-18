$gwx_XC_119=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_119 || [];
function gz$gwx_XC_119_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_119_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tree-select'])
Z([3,'tree-select__nav'])
Z([[7],[3,'items']])
Z([3,'index'])
Z([3,'onClickNav'])
Z([a,[3,'tree-select__nav-item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[1,'tree-select__nav-item--select'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'tree-select__nav-item__text'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'tree-select__content'])
Z([[7],[3,'subItems']])
Z(z[3])
Z([3,'onSelectItem'])
Z([a,[3,'tree-select__item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeId']],[[6],[[7],[3,'item']],[3,'id']]],[1,'tree-select__item-select'],[1,'']]])
Z(z[6])
Z([3,'tree-select__item-text'])
Z([a,z[8][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_119_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_119=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_119=true;
var x=['./pages/chooseSportType/chooseSportType.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_119_1()
var x5MC=_n('view')
_rz(z,x5MC,'class',0,e,s,gg)
var o6MC=_mz(z,'scroll-view',['scrollY',-1,'class',1],[],e,s,gg)
var f7MC=_v()
_(o6MC,f7MC)
var c8MC=function(o0MC,h9MC,cANC,gg){
var lCNC=_mz(z,'view',['bind:tap',4,'class',1,'data-index',2],[],o0MC,h9MC,gg)
var aDNC=_n('view')
_rz(z,aDNC,'class',7,o0MC,h9MC,gg)
var tENC=_oz(z,8,o0MC,h9MC,gg)
_(aDNC,tENC)
_(lCNC,aDNC)
_(cANC,lCNC)
return cANC
}
f7MC.wxXCkey=2
_2z(z,2,c8MC,e,s,gg,f7MC,'item','index','index')
_(x5MC,o6MC)
var eFNC=_mz(z,'scroll-view',['scrollY',-1,'class',9],[],e,s,gg)
var bGNC=_v()
_(eFNC,bGNC)
var oHNC=function(oJNC,xINC,fKNC,gg){
var hMNC=_mz(z,'view',['bind:tap',12,'class',1,'data-index',2],[],oJNC,xINC,gg)
var oNNC=_n('view')
_rz(z,oNNC,'class',15,oJNC,xINC,gg)
var cONC=_oz(z,16,oJNC,xINC,gg)
_(oNNC,cONC)
_(hMNC,oNNC)
_(fKNC,hMNC)
return fKNC
}
bGNC.wxXCkey=2
_2z(z,10,oHNC,e,s,gg,bGNC,'item','index','index')
_(x5MC,eFNC)
_(r,x5MC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_119";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_119();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/chooseSportType/chooseSportType.wxml'] = [$gwx_XC_119, './pages/chooseSportType/chooseSportType.wxml'];else __wxAppCode__['pages/chooseSportType/chooseSportType.wxml'] = $gwx_XC_119( './pages/chooseSportType/chooseSportType.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/chooseSportType/chooseSportType.wxss'] = setCssToHead([".",[1],"tree-select{background-color:#fff;display:-webkit-flex;display:flex;min-height:100vh;position:relative;-webkit-user-select:none;user-select:none}\n.",[1],"tree-select__nav{background:#f7f7f7;width:",[0,280],"}\n.",[1],"tree-select__nav-item{box-sizing:border-box;color:#969699;font-size:",[0,26],";overflow:hidden;padding:",[0,28]," ",[0,24],";position:relative}\n.",[1],"tree-select__nav-item--select{background:#fff;color:#1a1b1d;position:relative}\n.",[1],"tree-select__nav-item--select::before{background:#ff9b26;content:\x22\x22;height:",[0,52],";left:0;position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,6],"}\n.",[1],"tree-select__item{color:#1a1b1d;font-size:",[0,26],";margin:0 ",[0,30],"}\n.",[1],"tree-select__item-select{color:#ff9b26}\n.",[1],"tree-select__item-text{padding:",[0,30],";position:relative}\n.",[1],"tree-select__item-text::after{border-bottom:",[0,1]," solid rgba(0,0,0,.1);bottom:0;content:\x22\x22;left:0;position:absolute;right:0;-webkit-transform:scaleY(.5);transform:scaleY(.5);-webkit-transform-origin:0 100%;transform-origin:0 100%;z-index:2}\n.",[1],"loadmore{font-size:0;margin:",[0,40]," auto;text-align:center;width:65%}\n.",[1],"loadmore__tips{color:rgba(0,0,0,.3);display:inline-block;font-size:",[0,26],";line-height:1.6;vertical-align:middle}\n.",[1],"loadmor__line{margin-top:",[0,96],";position:relative}\n.",[1],"loadmor__line::after{border-top:",[0,1]," solid rgba(0,0,0,.1);content:\x22\x22;left:0;position:absolute;right:0;top:0;-webkit-transform:scaleY(.5);transform:scaleY(.5);-webkit-transform-origin:0 100%;transform-origin:0 100%;z-index:1}\n.",[1],"loadmor__line .",[1],"loadmore__tips{background-color:#fff;padding:0 ",[0,16],";position:relative;top:-.9em;z-index:2}\n",],undefined,{path:"./pages/chooseSportType/chooseSportType.wxss"});
}