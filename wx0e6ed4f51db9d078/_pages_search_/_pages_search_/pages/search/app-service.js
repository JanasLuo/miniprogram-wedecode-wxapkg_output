var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/search/search',{"backgroundTextStyle":"dark","navigationBarTitleText":"携程旅行","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","backgroundColor":"#FAFAFC","navigationStyle":"default","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/search/searchUtil.wxs"]);__wxCodeSpace__.initializeCodeChunk("pages/search/chunk_0",["pages/search/search"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx41 || [];
__WXML_GLOBAL__.ops_set.$gwx41=z;
__WXML_GLOBAL__.ops_init.$gwx41=true;
var nv_require=function(){var nnm={"p_./pages/search/searchUtil.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/search/search.wxml']={};
f_['./pages/search/search.wxml']['util'] =f_['./pages/search/searchUtil.wxs'] || nv_require("p_./pages/search/searchUtil.wxs");
f_['./pages/search/search.wxml']['util']();

f_['./pages/search/searchUtil.wxs'] = nv_require("p_./pages/search/searchUtil.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_utils = ({nv_getShowText:(function (nv_text){if (!!nv_text && nv_text.nv_length > 8){return(nv_text.nv_slice(0,8) + "...")};return(nv_text)}),});nv_module.nv_exports = ({nv_getShowText:nv_utils.nv_getShowText,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx41();$gwx41_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_0 || [];
function gz$gwx41_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inputValue']])
Z([3,'scroll'])
Z([3,'lower'])
Z([3,'upper'])
Z([3,'scorll-view-v'])
Z([3,'true'])
Z(z[0])
Z([[6],[[7],[3,'listData']],[3,'length']])
Z([3,'idx'])
Z([[7],[3,'listData']])
Z(z[8])
Z([3,'suggestItemClick'])
Z([[7],[3,'item']])
Z([[7],[3,'idx']])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'idx',[[7],[3,'idx']]]],[[8],'inputValue',[[7],[3,'inputValue']]]],[[8],'listTagWidth',[[7],[3,'listTagWidth']]]],[[8],'listSightTagWidth',[[7],[3,'listSightTagWidth']]]],[[8],'isIOS',[[7],[3,'isIOS']]]])
Z([[6],[[7],[3,'item']],[3,'tempName']])
Z([3,'ids'])
Z([3,'objItem'])
Z([[7],[3,'homeData']])
Z(z[16])
Z([[9],[[9],[[10],[[7],[3,'objItem']]],[[8],'ids',[[7],[3,'ids']]]],[[8],'isHis',[[2,'=='],[[6],[[7],[3,'objItem']],[3,'dataType']],[1,'his']]]])
Z([3,'floatItemTmp'])
Z([3,'listItemTmp'])
Z([3,'list-blcok-content'])
Z([3,'label_text'])
Z([[2,'=='],[[7],[3,'type']],[1,'author']])
Z([[2,'>'],[[6],[[7],[3,'districtName']],[3,'length']],[1,0]])
Z([[2,'&&'],[[7],[3,'numText']],[[2,'>'],[[6],[[7],[3,'numText']],[3,'length']],[1,0]]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'more']],[[6],[[7],[3,'more']],[3,'show']]],[[2,'=='],[[7],[3,'type']],[1,'author']]])
Z([[2,'&&'],[[7],[3,'childTagList']],[[2,'>'],[[6],[[7],[3,'childTagList']],[3,'length']],[1,0]]])
Z([3,'hotelstoreTmp'])
Z(z[26])
Z([[2,'&&'],[[7],[3,'hotelstoreInterest']],[[2,'>'],[[6],[[7],[3,'hotelstoreInterest']],[3,'length']],[1,0]]])
Z([3,'plantshipflagTmp'])
Z(z[26])
Z(z[32])
Z([3,'tagIdx'])
Z([[7],[3,'hotelstoreInterest']])
Z(z[36])
Z([[2,'>'],[[7],[3,'tagIdx']],[1,0]])
Z(z[21])
Z([[2,'?:'],[[2,'=='],[[7],[3,'ids']],[1,0]],[1,'ref-content-first'],[1,'ref-content']])
Z([[7],[3,'isHis']])
Z(z[8])
Z([[7],[3,'itemList']])
Z(z[8])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'url']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'url']],[3,'length']],[1,0]]])
Z([3,'hotWordClick'])
Z([3,'ref-tag'])
Z([[2,'?:'],[[7],[3,'isHis']],[1,'1'],[1,'0']])
Z(z[12])
Z(z[13])
Z([[2,'!'],[[7],[3,'isHis']]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_0=true;
var x=['./pages/search/search.wxml'];d_[x[0]]={}
d_[x[0]]["listItemTmp"]=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var b=x[0]+':listItemTmp'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',23,e,s,gg)
var cF=_n('label')
_rz(z,cF,'class',24,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,25,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,26,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,27,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,28,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,29,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["hotelstoreTmp"]=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var b=x[0]+':hotelstoreTmp'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,31,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,32,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["plantshipflagTmp"]=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var b=x[0]+':plantshipflagTmp'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,34,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,35,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,39,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,37,fE,e,s,gg,oD,'item','tagIdx','tagIdx')
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["floatItemTmp"]=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var b=x[0]+':floatItemTmp'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',41,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,42,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,46,hG,cF,gg)){oJ.wxVkey=1
var lK=_mz(z,'view',['bindtap',47,'class',1,'data-history',2,'data-itemData',3,'data-sort',4],[],hG,cF,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,52,hG,cF,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(oJ,lK)
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,44,fE,e,s,gg,oD,'item','idx','idx')
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
var xC=_mz(z,'scroll-view',['bindscroll',1,'bindscrolltolower',1,'bindscrolltoupper',2,'class',3,'scrollY',4],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['bindtap',11,'data-info',1,'data-sort',2],[],oJ,cI,gg)
var eN=_v()
_(tM,eN)
var bO=_oz(z,15,oJ,cI,gg)
var oP=_gd(x[0],bO,e_,d_)
if(oP){
var xQ=_1z(z,14,oJ,cI,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[0],31,27)
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,9,oH,e,s,gg,hG,'item','idx','idx')
}
else{cF.wxVkey=2
}
cF.wxXCkey=1
_(oD,fE)
}
else{oD.wxVkey=2
var oR=_v()
_(oD,oR)
var fS=function(hU,cT,oV,gg){
var oX=_v()
_(oV,oX)
var lY=_oz(z,21,hU,cT,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,20,hU,cT,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],46,22)
return oV
}
oR.wxXCkey=2
_2z(z,18,fS,e,s,gg,oR,'objItem','ids','ids')
}
oD.wxXCkey=1
_(r,xC)
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/search.wxml'] = [$gwx41_XC_0, './pages/search/search.wxml'];else __wxAppCode__['pages/search/search.wxml'] = $gwx41_XC_0( './pages/search/search.wxml' );
	;__wxRoute = "pages/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/search.js";define("pages/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../cwx/cwx.js"),a=["travel","car","train","sight","hotel","ticket","food","shop","inn","codeword"],i=["bus","flighthotel","plane","group","huodong","entertainment","cruise","port","hotplaylist"],r={bus:"car",flighthotel:"travel",plane:"flight",group:"tuan",huodong:"fun",entertainment:"fun",cruise:"ship",port:"ship",hotplaylist:"netredspot"},o="SEARCH_HISTORY_CLICK",n="",c="",s=375,l=675,h="",d=(wx.getDeviceInfo()||{}).platform,u=!1;(0,e.CPage)({pageId:"10650016415",searchIconType:"search",title:"搜索",checkPerformance:!0,data:{windowHeight:675,loading:!1,listTagWidth:49,listSightTagWidth:49,focus:!1,inputValue:"",listData:[],homeData:[],hotSearchData:{},isIOS:"ios"==d,resultPageUrl:"",jumpInfo:{},keyboardHeight:0},onLoad:function(t){var e=this;wx.onKeyboardHeightChange((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("ifA"),e.handlekbheightchange(t.height)})),this._refreshLocationInfo();var a=wx.getWindowInfo()||{};s=a.windowWidth||375,l=a.windowHeight||675;var i=t.keyword,r=void 0===i?"":i;r.length>0&&this.setData({inputValue:r,windowHeight:l,loading:!0,listData:[],resultPageUrl:""},(function(){wx.j("jb3"),e._lenovoRequest(r)}))},onShow:function(){e.cwx.setNavigationBarTitle({title:"携程旅行"}),this._refreshLocationInfo(),this.setData({listTagWidth:(s-98)/4,listSightTagWidth:(s-83)/3});var t=this;try{e.cwx.getPRSetting().then((function(e){wx.j("cWP"),u=(null==e?void 0:e.personalRecommendSwitch)||!1,t._refreshHotWord()})).catch((function(e){wx.j("LYQ"),t._refreshHotWord()}))}catch(e){t._refreshHotWord()}},_refreshLocationInfo:function(){wx.j("p2L");var t=e.cwx.locate.getCachedGeoPoint();t&&(n=t.latitude||"",c=t.longitude||"");var a=e.cwx.locate.getCachedCtripCity();a&&a.data&&a.data.CityEntities&&a.data.CityEntities.length>0&&(h=a.data.CityEntities[0])},_refreshHotWord:function(){wx.j("5o5");0==this.data.inputValue.length&&this._refRequest()},onShareAppMessage:function(){return this.ubtTrace("wx_search_page",{actionCode:"c_share"}),{title:"搜索目的地/交通/景点/酒店",desc:"搜索目的地/交通/景点/酒店",path:"/pages/search/search"}},handlekbheightchange:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;wx.j("dpd"),t>0&&0==this.data.keyboardHeight&&this.setData({keyboardHeight:t})},bindKeyInput:function(t){wx.j("EKI");var e=t.detail.value;e!=this.data.inputValue&&(this.setData({inputValue:e,loading:!0,listData:[],resultPageUrl:""}),this._lenovoRequest(e))},clearText:function(){wx.j("amw"),this.setData({inputValue:"",listData:[],loading:!1}),this._refRequest(),this.ubtTrace("wx_search_page",{actionCode:"cleartext"})},searchBtnClick:function(){wx.j("Ipx");var e=this.data,a=e.listData,i=void 0===a?[]:a,r=e.inputValue,o=void 0===r?"":r,n=e.resultPageUrl,c=void 0===n?"":n,s=e.jumpInfo,l=void 0===s?{}:s;if(i.length>0&&o.length>0){this._reportCodeword(l);var d=i[0]||{};if(!d)return;var u=d,g=d,w=d.url,p=null==d?void 0:d.isAd;c.length>0&&c!=d.url&&(g={word:this.data.inputValue,url:c},w=c,p=l.isAd,u=l||d),p||this._addClickItemToHis(g),this._gotoTargetPage(w),this.ubtTrace("c_wx_sb",t({url:w||"",keyword:u.word||"",type:u.type||"",sort:1,code:u.code||"",cityId:h.cityID||"",inputkeyword:this.data.inputValue,queryrule:u.queryrule},this.commonTraceParam()))}},cancelClick:function(){wx.j("nh6"),e.cwx.navigateBack(),this.ubtTrace("c_wx_cancel",{actionCode:"cancel"})},hotWordClick:function(e){wx.j("xcJ");var a=e.currentTarget.dataset,i=a.itemdata||{},r=a.history||!1,o=a.sort||0;i.iconSrc="",this._gotoTargetPage(i.url);var n=1==r?"c_wx_his":"c_wx_hot";1==r&&this._addDataToHistory(i),this.ubtTrace(n,t({url:i.url||"",actionCode:n,keyword:i.historyWord||i.text||"",type:i.type||"",sort:o+1,cityId:h.cityID||""},this.commonTraceParam()))},deleteHistoryClick:function(){wx.j("C6w"),e.cwx.removeStorageSync(o),this._updateDeleteView({}),this.ubtTrace("c_wx_ch",t({actionCode:"c_ch",cityId:h.cityID||""},this.commonTraceParam()))},listTagClick:function(t){wx.j("YNE");var e=t.currentTarget.dataset.info||{};this._addClickItemToHis(e),this._gotoTargetPage(e.url),this.lenovoTrace("c_wx_ac",e,0,1)},commonTraceParam:function(){return wx.j("O8k"),{lat:n,lon:c,clientId:e.cwx.clientID||"",OS:d}},suggestItemClick:function(t){wx.j("vPP");var e=t.currentTarget.dataset,a=e.info||{};this._reportCodeword(a);var i=e.sort||0;null!=a&&a.isAd||this._addClickItemToHis(a),this._gotoTargetPage(a.url),a.traceInfo&&this._sendExposefn(a,"click"),this.lenovoTrace("c_wx_ac",a,i)},lenovoTrace:function(e,a,i){var r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0;wx.j("1XH"),this.ubtTrace(e,t({url:a.url||"",keyword:a.word||"",type:a.type||"",sort:i+1,code:a.code||"",cityId:h.cityID||"",querycode:a.querycode,queryrule:a.queryrule,issub:r||0,inputkeyword:this.data.inputValue},this.commonTraceParam()))},bindReplaceInput:function(t){wx.j("eDe");var e=t.detail.value,a=t.detail.cursor;-1!=a&&(a=t.detail.value.slice(0,a).replace(/11/g,"2").length);return{value:e.replace(/11/g,"2"),cursor:a}},bindHideKeyboard:function(t){wx.j("KE1"),"123"===t.detail.value&&wx.hideKeyboard()},_refRequest:function(){wx.j("JEx");var a=this,i=this.data.hotSearchData;i&&i.itemList?this._showHotSearchView(i,!0):e.cwx.request({url:"https://m.ctrip.com/restapi/soa2/14854/json/gethotsearchrespbysmallprogram",data:{action:"hotword",cityId:h.cityID||0,clientId:e.cwx.clientID||"",clientSystem:d,coordAccuracy:"5.000000",lat:n||-180,lon:c||-180,personalRecommendSwitch:u},success:function(e){wx.j("YRv");var i={};e&&e.data&&e.data.respInfo&&(i=e.data.respInfo||{});var r=t(t({},i.recHotSearch),{},{dataType:"hotsearch"}),o=a._configHotWordIcon(r)||{};a._showHotSearchView(o,!1)},fail:function(t){}})},_getHighLightStrArray:function(t,e){wx.j("ZFk");for(var a=t,i=0;i<e.length;i++){var r=e[i];try{a=a.replace(new RegExp("".concat(r),"g"),"%%".concat(r,"%%"))}catch(t){}}return a.split("%%")},_processUrl:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return wx.j("sBa"),t?t.indexOf("http")<0?0==t.indexOf("/")?t:"/"+t:t:""},_processData:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=arguments.length>1?arguments[1]:void 0;wx.j("AHt");var i=e.data||[],r=e.highLights||[];if(null==i||i.length<=0)this.setData({resultPageUrl:"",jumpInfo:{},listData:[],loading:!1});else{for(var o,n=e.queryRule,c=void 0===n?"":n,s=e.queryCode,l=void 0===s?"":s,h=function(){var e;(o=i[d]||{}).imgSrc=t._getImgeSrc(o),o.highLights=r,o.queryrule=c,o.querycode=l,o.searchArray=t._getHighLightStrArray(o.word,r);var a=[];o.searchArray.map((function(t,e){wx.j("ifK"),a.push(o.highLights.indexOf(t)>-1)})),o.highArray=a,o.tempName=t._setTempName(o.type),o.traceInfo&&t._sendExposefn(o,"show"),null===(e=o.childTagList)||void 0===e||e.map((function(e){wx.j("mwd"),e.querycode=l,e.queryrule=c,t.lenovoTrace("c_wx_lenovo_view_word",e,0,1)})),t.lenovoTrace("c_wx_lenovo_view_word",o,d)},d=0;d<i.length;d++)h();var u=e.jumpInfo||{};u.word=u.word||a||"",u.queryrule=e.queryRule||"",this.setData({resultPageUrl:e.resultPageUrl||"",jumpInfo:u||{},listData:i,loading:!1})}},_setTempName:function(t){return wx.j("3Kz"),["hotelstore","plantshipflag"].indexOf(t)>-1?"".concat(t,"Tmp"):"listItemTmp"},_getIconSrc:function(t){wx.j("dri");return t?"https://images3.c-ctrip.com/search/native_images/search_icon_sr_"+t.replace("icon","")+".png":""},_getImgeSrc:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("Iec");var e="district",o=t.type||"";if("author"==o)return t.imageUrl;var n="https://images3.c-ctrip.com/search/native_images/search_";return o&&(a.indexOf(o)>-1&&(e=o),i.indexOf(o)>-1&&(e=r[o])),t.imageUrl&&"hotelstore"==o?t.imageUrl:n+e+".png"},_configHotWordIcon:function(){var t,e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return wx.j("dpj"),null==a||null===(t=a.itemList)||void 0===t||t.map((function(t){wx.j("SAR"),t.iconSrc=e._getIconSrc(t.iconType)})),a},_removeSameItem:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("35f");for(var a=[],i=0;i<t.length;i++){var r=t[i]||{};e.text!=r.text&&a.push(r)}return a},_addDataToHistory:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("uGd");var a=e.cwx.getStorageSync(o)||{},i=a.itemList||[];i.length>0?(i=this._removeSameItem(i,t)).unshift(t):i=[t];var r=10;i.length>r&&i.pop(),a={dataType:"his",title:"历史搜索",itemList:i},e.cwx.setStorageSync(o,a)},_updateDeleteView:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("sFZ");var e=this.data.homeData||[];e.length>1&&e.shift(),"his"==t.dataType&&e.unshift(t),this.setData({homeData:e})},_showHotSearchView:function(a,i){wx.j("keL");var r=e.cwx.getStorageSync(o)||{},n=[a],c=(r=this._configHotWordIcon(r)).itemList&&r.itemList.length||0;c>0&&(n=[r,a]),this.setData({homeData:n,hotSearchData:a,listData:[],loading:!1}),i||this.ubtTrace("c_wx_hot_req",t({cityId:h.cityID,historyCount:c},this.commonTraceParam()))},_replaceTsFn:function(t){if(wx.j("8CO"),t.indexOf("__TS__")>-1||t.indexOf("{{TS}}")>-1){var e=(new Date).getTime();t=(t=t.replace("__TS__",e)).replace("{{TS}}",e)}return t},_sendExposefn:function(t,a){var i=this;wx.j("3gv");var r=this;if(t.traceInfo){var o=t.traceInfo,n=[];(n="show"==a?o.impTrackingUrls||[]:o.clickTrackingUrls||[])&&n.length>0&&n.forEach((function(t){wx.j("FxC");var o=t;if(o){var n={data:JSON.parse(JSON.stringify(t)),event:a,type:"min_app"};o=i._replaceTsFn(o);try{e.cwx.request({url:o,method:"GET",success:function(t){wx.j("uq5"),n.success=JSON.stringify(t),r.ubtTrace("129055",n)},fail:function(t){wx.j("z7D"),n.error=JSON.stringify(t),r.ubtTrace("129056",n)}})}catch(t){n.error=JSON.stringify(t)+"catch error",r.ubtTrace("129056",n)}}}))}},_addClickItemToHis:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(wx.j("BQD"),t&&"undefined"!==t){var e={text:t.word||"",type:t.type||"",url:t.url||"",historyWord:t.word||"",ishistory:"1"};t.word&&t.url&&this._addDataToHistory(e)}},_gotoTargetPage:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("VJ4");var a=this._processUrl(t);if(a){var i=e.cwx.canIUse("web-view");if(0==a.toLowerCase().indexOf("http")&&i){var r=a.replace(/[\u4e00-\u9fa5]+/g,(function(t){return wx.j("VnU"),encodeURIComponent(t)}));e.cwx.component.cwebview({data:{url:encodeURIComponent(r),needLogin:!1}})}else e.cwx.navigateTo({url:a})}},_reportCodeword:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(wx.j("wrF"),null!=t&&t.codeword){var a=(null==t?void 0:t.codeword)||{},i={allianceid:"".concat((null==a?void 0:a.aid)||""),sid:"".concat((null==a?void 0:a.sid)||""),ouid:"".concat((null==a?void 0:a.ouid)||""),search_keywords:(null==t?void 0:t.word)||"",search_type:"search"};this.ubtTrace("c_wx_search_common",i),e.cwx.mkt.setSearchUnion(i)}},_lenovoRequest:function(a){if(wx.j("nod"),0!=a.length){var i=this;i.ubtTrace("c_wx_lenovo_load",t({cityId:h.cityID||"",inputkeyword:a},i.commonTraceParam()));var r=h.cityID||"",o={action:"wechat",clientId:e.cwx.clientID||"",clientInfo:{system:d},keyword:a,personalRec:u?1:0},s={};n&&(s.lat=parseFloat(n)),c&&(s.lon=parseFloat(c)),r&&(s.cityId=parseInt(r)),o.locationInfo=s,e.cwx.request({url:"https://m.ctrip.com/restapi/soa2/30668/search",data:o,header:{"content-type":"application/json"},method:"POST",success:function(e){wx.j("s4U"),i.ubtTrace("c_wx_req",t({cityId:h.cityID||"",inputkeyword:a,queryrule:e.data.queryRule,timeused:e.data.timeUsed,querycode:e.data.queryCode},i.commonTraceParam())),a==i.data.inputValue&&i._processData(e.data,a)},fail:function(t){wx.j("bSo"),a==i.data.inputValue&&i._processData({},a)}})}else this._refRequest()}});
},{isPage:true,isComponent:true,currentFile:'pages/search/search.js'});require("pages/search/search.js");