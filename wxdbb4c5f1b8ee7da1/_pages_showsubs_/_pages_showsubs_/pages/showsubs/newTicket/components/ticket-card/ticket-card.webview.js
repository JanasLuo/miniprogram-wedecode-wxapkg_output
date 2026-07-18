$gwx14_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_77 || [];
function gz$gwx14_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'ticket-card '],[[2,'?:'],[[7],[3,'noBorder']],[1,'ticket-card-no-border'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'status']],[[2,'+'],[1,'ticket-card-'],[[7],[3,'status']]],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'select']],[1,'ticket-card-selected'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'showStatus']],[1,5]],[1,'ticket-card-cancel'],[1,'']]])
Z([[2,'&&'],[[7],[3,'flagLabel']],[[2,'||'],[[2,'!=='],[[7],[3,'showStatus']],[1,4]],[[2,'!=='],[[7],[3,'showStatus']],[1,5]]]])
Z([a,[3,'ticket-card-flag '],[[2,'?:'],[[7],[3,'flagType']],[[2,'+'],[1,'ticket-card-flag-'],[[7],[3,'flagType']]],[1,'']]])
Z([a,[[7],[3,'flagLabel']]])
Z([[2,'==='],[[7],[3,'showStatus']],[1,5]])
Z([3,'ticket-card-tips'])
Z([3,'演出取消'])
Z([[2,'==='],[[7],[3,'showStatus']],[1,4]])
Z([3,'ticket-card-tips delay'])
Z([3,'演出延期'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_77=true;
var x=['./pages/showsubs/newTicket/components/ticket-card/ticket-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_77_1()
var h3SC=_n('view')
_rz(z,h3SC,'class',0,e,s,gg)
var o4SC=_v()
_(h3SC,o4SC)
if(_oz(z,1,e,s,gg)){o4SC.wxVkey=1
var l7SC=_n('view')
_rz(z,l7SC,'class',2,e,s,gg)
var a8SC=_oz(z,3,e,s,gg)
_(l7SC,a8SC)
_(o4SC,l7SC)
}
var c5SC=_v()
_(h3SC,c5SC)
if(_oz(z,4,e,s,gg)){c5SC.wxVkey=1
var t9SC=_n('view')
_rz(z,t9SC,'class',5,e,s,gg)
var e0SC=_n('span')
var bATC=_oz(z,6,e,s,gg)
_(e0SC,bATC)
_(t9SC,e0SC)
_(c5SC,t9SC)
}
var o6SC=_v()
_(h3SC,o6SC)
if(_oz(z,7,e,s,gg)){o6SC.wxVkey=1
var oBTC=_n('view')
_rz(z,oBTC,'class',8,e,s,gg)
var xCTC=_n('span')
var oDTC=_oz(z,9,e,s,gg)
_(xCTC,oDTC)
_(oBTC,xCTC)
_(o6SC,oBTC)
}
var fETC=_n('slot')
_(h3SC,fETC)
o4SC.wxXCkey=1
c5SC.wxXCkey=1
o6SC.wxXCkey=1
_(r,h3SC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/newTicket/components/ticket-card/ticket-card.wxml'] = [$gwx14_XC_77, './pages/showsubs/newTicket/components/ticket-card/ticket-card.wxml'];else __wxAppCode__['pages/showsubs/newTicket/components/ticket-card/ticket-card.wxml'] = $gwx14_XC_77( './pages/showsubs/newTicket/components/ticket-card/ticket-card.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/newTicket/components/ticket-card/ticket-card.wxss'] = setCssToHead([".",[1],"ticket-card{-webkit-align-items:center;align-items:center;border:",[0,1]," solid #ddd;border-radius:",[0,8],";box-shadow:0 0 ",[0,10]," ",[0,2]," #fff;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;padding:",[0,12]," 0;position:relative;text-align:center}\n.",[1],"ticket-card-no-border{border:",[0,1]," solid transparent}\n.",[1],"ticket-card-lightdisable{border:",[0,1]," solid #ddd;color:#ccc}\n.",[1],"ticket-card-disable{border:",[0,1]," solid #ccc;color:#ccc}\n.",[1],"ticket-card-flag{-webkit-align-items:center;align-items:center;background-image:linear-gradient(60deg,#ff5a5a,#ff766d 94%);border-radius:",[0,8]," 0 ",[0,7]," 0;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,18],";height:",[0,26],";-webkit-justify-content:center;justify-content:center;left:",[0,-1],";min-width:",[0,38],";padding:0 ",[0,6],";position:absolute;top:",[0,-1],"}\n.",[1],"ticket-card-flag-orange{background-image:linear-gradient(-217deg,#ffa273,#ff7b43)}\n.",[1],"ticket-card-flag-disable{background:#ccc}\n.",[1],"ticket-card-selected{border:",[0,1]," solid rgba(255,45,45,.78);box-shadow:0 0 ",[0,10]," ",[0,2]," #ffc9ca;color:#f03d37}\n.",[1],"ticket-card-tips{-webkit-align-items:center;align-items:center;background-image:linear-gradient(60deg,#ccc,#ccc 94%);border-radius:",[0,8]," ",[0,0]," ",[0,7]," ",[0,0],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,18],";height:",[0,26],";-webkit-justify-content:center;justify-content:center;left:",[0,-1],";min-width:",[0,38],";padding:0 ",[0,6],";position:absolute;top:",[0,-1],"}\n.",[1],"delay{background-image:linear-gradient(60deg,#9aa0bc,#868eb1 94%)}\n.",[1],"ticket-card-cancel{color:#ccc}\n",],undefined,{path:"./pages/showsubs/newTicket/components/ticket-card/ticket-card.wxss"});
}