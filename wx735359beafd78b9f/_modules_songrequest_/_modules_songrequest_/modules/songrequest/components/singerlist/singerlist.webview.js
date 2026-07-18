$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-all'])
Z([[7],[3,'singerList']])
Z([3,'index'])
Z([3,'searchSingerInfo'])
Z([3,'list-singer'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'singer-wrap'])
Z([3,'singer-default'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/default-singer.png'])
Z([3,'singer-pic'])
Z([1,true])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'singer-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./modules/songrequest/components/singerlist/singerlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
var tQD=_n('view')
_rz(z,tQD,'class',0,e,s,gg)
var eRD=_v()
_(tQD,eRD)
var bSD=function(xUD,oTD,oVD,gg){
var cXD=_mz(z,'view',['catchtap',3,'class',1,'data-singerid',2],[],xUD,oTD,gg)
var hYD=_n('view')
_rz(z,hYD,'class',6,xUD,oTD,gg)
var oZD=_mz(z,'image',['class',7,'src',1],[],xUD,oTD,gg)
_(hYD,oZD)
var c1D=_mz(z,'image',['class',9,'lazyLoad',1,'mode',2,'src',3],[],xUD,oTD,gg)
_(hYD,c1D)
_(cXD,hYD)
var o2D=_n('view')
_rz(z,o2D,'class',13,xUD,oTD,gg)
var l3D=_oz(z,14,xUD,oTD,gg)
_(o2D,l3D)
_(cXD,o2D)
_(oVD,cXD)
return oVD
}
eRD.wxXCkey=2
_2z(z,1,bSD,e,s,gg,eRD,'item','index','index')
_(r,tQD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxml'] = [$gwx16_XC_4, './modules/songrequest/components/singerlist/singerlist.wxml'];else __wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxml'] = $gwx16_XC_4( './modules/songrequest/components/singerlist/singerlist.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxss'] = setCssToHead([".",[1],"list-all{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin:0 auto;padding:",[0,0]," ",[0,0]," ",[0,170],";width:",[0,670],"}\n.",[1],"list-singer{box-sizing:border-box;height:",[0,254],";padding:0 ",[0,13]," ",[0,64],";text-align:center;width:",[0,166],"}\n.",[1],"singer-wrap{box-sizing:border-box;height:",[0,120],";padding:0 ",[0,10],";position:relative;width:",[0,140],"}\n.",[1],"singer-default{height:",[0,120],";left:50%;position:absolute;top:0;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,120],";z-index:0}\n.",[1],"singer-pic{border-radius:50%;height:",[0,120],";position:relative;width:",[0,120],";z-index:1}\n.",[1],"singer-name{height:",[0,40],";line-height:",[0,40],";margin-top:",[0,30],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,140],"}\n",],undefined,{path:"./modules/songrequest/components/singerlist/singerlist.wxss"});
}