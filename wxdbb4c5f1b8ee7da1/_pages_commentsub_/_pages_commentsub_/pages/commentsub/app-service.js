var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/commentsub/components/discussInput/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/commentsub/my-discussion.json'] = {"navigationBarTitleText":"我的参与","enablePullDownRefresh":true,"usingComponents":{"bottomModal":"../movie/components/commentBottomModal/_index","discussInput":"./components/discussInput/_index","comment":"../movie/components/comment/_index"}};
		__wxAppCode__['pages/commentsub/sub-comment.json'] = {"enablePullDownRefresh":true,"usingComponents":{"bottomModal":"../../components/bottomModal/index","comment-star":"../movie/components/commentStar/_index","comment-input":"../movie/components/commentInput/_index","long-comment":"../movie/components/longComment/_index","comment-bottom-modal":"../movie/components/commentBottomModal/_index","comment":"../movie/components/comment/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
		__wxAppCode__['pages/commentsub/sub-package/components/likeShare/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/commentsub/topic-list-share.json'] = {"navigationBarTitleText":"分享给好友","usingComponents":{}};
		__wxAppCode__['pages/commentsub/topic-list.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"customnavigation":"../../components/navigation/index"}};
		__wxAppCode__['pages/commentsub/topic-share.json'] = {"navigationBarTitleText":"分享给好友","usingComponents":{}};
		__wxAppCode__['pages/commentsub/topic.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"customnavigation":"../../components/navigation/index","comment-star":"../movie/components/commentStar/_index","movie-card":"../movie/components/movieCard/_index","bottomModal":"../movie/components/commentBottomModal/_index","discussInput":"./components/discussInput/_index","comment":"../movie/components/comment/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
		__wxAppCode__['pages/commentsub/watched.json'] = {"navigationBarTitleText":"看过","enablePullDownRefresh":false,"usingComponents":{"dialog":"../../components/dialog/_index","sharedialog":"./sub-package/components/likeShare/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider","t-captcha":"plugin://wxb302e0fc8ab232b4/t-captcha"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/commentsub/my-discussion.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/commentsub/sub-comment.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/commentsub/topic-list-share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/commentsub/topic-list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/commentsub/topic-share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/commentsub/topic.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/commentsub/watched.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25 || [];
__WXML_GLOBAL__.ops_set.$gwx25=z;
__WXML_GLOBAL__.ops_init.$gwx25=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx25();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/scripts/topic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},n=require("../../../scripts/md5"),o=(e=n)&&e.__esModule?e:{default:e},r=getApp(),i=require("../../movie/scripts/comment"),u=i.numberFormat,a=i.formatVoteTime,s=require("../../../scripts/utils").getRequestId,d=require("../static/_constant"),c=d.TOPIC_TYPE,m=d.TOPIC_VAL_TYPE,p={getMyTopics:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:10;return r.request().get("/review/topic/mine.json").query({topicId:e,offset:t,limit:n}).header({token:r.$user.token||"",channelId:r.channelId}).host("api").end().then((function(e){return e.body}))},getReplies:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,o=arguments[3],i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:10;return r.request().get("/review/v2/comments/replies.json").query({commentId:e,ugcType:t,ts:n,offset:o,limit:i}).header({channelId:r.channelId,token:r.$user.token||""}).host("api").end().then((function(e){return e.body}))},topicVote:function(e){return r.request().post("/sns/vote/info.json").query({channelId:r.channelId,utm_medium:r.isIphone?"iphone":"android"}).send(t({},e,{userId:r.$user.userId})).header({token:r.$user.token||"",timestamp:(new Date).getTime(),"content-type":"application/json"}).mediaSign().host("api").allowErrObj().end().then((function(e){return e.body}))},topicDetailInfo:function(e){return r.request().get("/sns/vote/info.json").query({voteId:e}).header({token:r.$user.token||"","content-type":"application/json"}).host("api").end().then((function(e){return e.body}))},voteSubscribeStatus:function(e){return r.request().get("/sns/vote/subscribe/status.json").query({voteId:e}).header({token:r.$user.token||"","content-type":"application/json"}).host("api").allowErrObj().end().then((function(e){return e.body}))},voteSubscribe:function(e){return r.request().post("/sns/vote/subscribe.json").send(t({},e,{userId:r.$user.userId})).header({token:r.$user.token||"",channelId:r.channelId,"content-type":"application/json"}).host("api").allowErrObj().end().then((function(e){return e.body}))},hotList:function(e){return r.request().get("/review/topic/hotList.json").query({movieId:e}).header({token:r.$user.token||"","content-type":"application/json"}).host("api").end().then((function(e){return e.body}))},movieInfo:function(e){var t=r.channelId,n=r.clientType,i=r.$uuidV2,u=r.$user.token,a=void 0===u?"":u,d=Math.floor(96*Math.random()+5),c="method=GET&token="+a+"&timestamp="+Date.now()+"&User-Agent=wxapp&index="+d+"&channelId="+t+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA",m=(0,o.default)(c);return r.request().get("/mmdb/movie/movieCard.json").query({movieId:e,clientType:n,channelId:t,ci:r.getPropSafely("$location.city.id",r,0),uuid:i,reqTraceId:s(),sign:m}).host("api").header({token:a,"content-type":"application/json"}).end().then((function(e){return e.body}))},hotListFormat:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e.length&&e.map((function(e){var t=e.hotComment,n=e.majorComment,o=e.vote,i=e.commentCount,s=e.viewCount,d=e.tag,p=void 0===d?0:d;return e.valTag=m[p],e.tagOriginal=p,e.tag=c[p],e.countText=i>=10?u(i)+"讨论":u(s)+"浏览",o&&o.id?(e.jumpText="去投票",e.jumpVal="vote"):i>0?(e.jumpText="围观一下",e.jumpVal="look"):(e.jumpText="去开荒",e.jumpVal="found"),t?e.renderTag="hot":n?(e.renderTag="major",e.majorComment.avatarUrl=r.img(e.majorComment.avatarUrl,58,58)):o&&(e.renderTag="vote",e.vote.renderNumber=o.number?u(o.number):0,e.vote.renderTime=a(o.residueTime)),e}))}};module.exports=p}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/scripts/topic.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/static/_common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function r(r){if(Array.isArray(r)){for(var t=0,e=Array(r.length);t<r.length;t++)e[t]=r[t];return e}return Array.from(r)}var t=function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return function(r,t){var e=[],n=!0,i=!1,a=void 0;try{for(var o,u=r[Symbol.iterator]();!(n=(o=u.next()).done)&&(e.push(o.value),!t||e.length!==t);n=!0);}catch(r){i=!0,a=r}finally{try{!n&&u.return&&u.return()}finally{if(i)throw a}}return e}(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e={0:14.399993896484375,1:9.623992919921875,2:14.399993896484375,3:14.399993896484375,4:14.399993896484375,5:14.399993896484375,6:14.399993896484375,7:13.12799072265625,8:14.399993896484375,9:14.399993896484375," ":7.9919891357421875,"!":7.9919891357421875,'"':10.24798583984375,"#":14.399993896484375,$:14.399993896484375,"%":23.279998779296875,"&":17.423995971679688,"'":5.855987548828125,"(":7.9919891357421875,")":7.9919891357421875,"*":12.143997192382812,"+":14.519989013671875,",":6.33599853515625,"-":14.519989013671875,".":6.33599853515625,"/":12,":":6.33599853515625,";":6.33599853515625,"<":14.519989013671875,"=":14.519989013671875,">":14.519989013671875,"?":12.887985229492188,"@":20.591995239257812,A:15.767990112304688,B:16.24798583984375,C:17.47198486328125,D:16.943984985351562,E:15.287994384765625,F:13.847991943359375,G:17.951995849609375,H:17.279998779296875,I:5.68798828125,J:12.407989501953125,K:16.55999755859375,L:14.11199951171875,M:21.167999267578125,N:17.255996704101562,O:18.407989501953125,P:15.407989501953125,Q:18.407989501953125,R:16.2239990234375,S:15.167999267578125,T:14.855987548828125,U:17.135986328125,V:15.33599853515625,W:22.319992065429688,X:15.287994384765625,Y:15.887985229492188,Z:14.975997924804688,"[":7.9919891357421875,"]":7.9919891357421875,"^":12.431991577148438,_:12,"`":7.9919891357421875,a:13.415985107421875,b:14.063995361328125,c:13.12799072265625,d:14.063995361328125,e:13.319992065429688,f:8.951995849609375,g:14.183990478515625,h:13.343994140625,i:6.1439971923828125,j:6.407989501953125,k:12.695999145507812,l:5.6399993896484375,m:20.519989013671875,n:13.415985107421875,o:14.063995361328125,p:14.063995361328125,q:14.063995361328125,r:8.759994506835938,s:12.1199951171875,t:8.519989013671875,u:13.439987182617188,v:11.5679931640625,w:18.1199951171875,x:12.215988159179688,y:11.90399169921875,z:11.68798828125,"{":7.9919891357421875,"|":4.67999267578125,"}":7.9919891357421875,"~":12,"":0},n=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,i=wx.createCanvasContext("shareCanvas");n&&(i.font=n);var a=i.measureText(r.toString()).width;if(void 0===a&&(a=0,n)){var o=n.split(" "),u=t(o,2),f=u[0],l=(u[1],parseInt(f));if(l)for(var g=l/24,s=0;s<r.length;s++)a+=e[r[s]]?e[r[s]]/2*g:24*g}return a},i=function(r){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:299,e=r.match(/[a-z]+[\-\']?[a-z]*/gi),i=r.split("\n"),a="",o=0,u=0,f=0,l=[],g=2*t+2,s=new RegExp("^[ ]+$"),h=function(r){s.test(r)&&f++,n(a+r,"24px PingFangSC-Regular")+f<=g?a+=r:(f=0,l.push(a),a=r)},c=0;c<i.length;c++)for(o=0,i[c].length||l.push("");o<i[c].length;){var v=i[c][o],p=/[a-zA-Z]/.test(v);if(p)i[c].substring(o,o+e[u].length)==e[u]&&(h(e[u]),o+=e[u].length,u++);else if(v.charCodeAt(0)>=55296&&v.charCodeAt(0)<=56319){var A=i[c].substring(o,o+2);h(A),o+=2}else h(i[c][o]),o++;o==i[c].length&&(l.push(a),a="")}return l},a=function(r){return function(r){return[0,1,2,3,4][Math.ceil(r.length/8)]}(parseInt(r,16).toString(2))};module.exports={getTextWidth:n,getContentTextList:i,get2RowsList:function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:299;if(r){var n=[],a=i(r,e);return a.map((function(r,e){var i=a.length,o=r.length,u=r;1===e&&i>t&&(o>15?u=u.substring(0,o-3)+"...":u+="..."),e<t&&n.push(u)})),n}},toRpx:function(r){return 2*r},cutstr:function(r,t){for(var e="",n=!1,i=0,o=0,u=0,f=0;f<r.length;f++){var l=r.codePointAt(f).toString(16);if(l.length>4&&1+ ++f<r.length&&(n="200d"==r.codePointAt(f+1).toString(16)),n){if(i+=a(l),f==r.length-1){if(!((o+=i)<=t))break;e+=r.substr(u,f-u+1)}}else{if(0!=i){if(o+=i,!((o+=a(l))<=t))break;e+=r.substr(u,f-u+1),u=f+1,i=0;continue}if(!((o+=a(l))<=t))break;e+=l.length<=4?r[f]:r[f-1]+r[f],u=f+1}}return e.length<r.length&&(e+="..."),e},mergeDraw:function(t,e){var n;if(t&&e){var i,a,o;if(e.avatarArr&&t.avatarArr&&(n=t.avatarArr).push.apply(n,r(e.avatarArr)),e.rectArr&&t.rectArr)(i=t.rectArr).push.apply(i,r(e.rectArr));if(e.textArr&&t.textArr)(a=t.textArr).push.apply(a,r(e.textArr));if(e.imgArr&&t.imgArr)(o=t.imgArr).push.apply(o,r(e.imgArr))}},getPrefixInfo:function(r){var t=r.sc,e=r.wish,i=r.cat,a="",o="",u="",f="",l=0;return i&&(i=i.replace(/,/g," / ")),t>0?(a="猫眼评分",o=t,u="#666666",f="#FAAF00",l+=5):(e>50?(a=e,o="人想看",l+=15,u="#FAAF00"):(a="",o=i),f="#666666"),{prefix:a,suffix:o,prefixColor:u,suffixColor:f,prefixWidth:l+=n(a,"26px PingFangSC-Regular")}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/static/_common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/static/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={DRAW_TYPE:{Info:1,List:2},VOTE_ICONS:{RED:"https://obj.pipi.cn/festatic/common/image/6498f45dfba95f69b573d97069bf80d5.png",BLUE:"https://obj.pipi.cn/festatic/common/image/d252a5bd9dd1c31fc32dbb0aa79914f2.png",BLACK:"https://obj.pipi.cn/festatic/common/image/7b76be476900af5ff65574b790ca36b1.png"},VOTE_TYPE:{PK:1,Question:2},VOTE_PK_BG:{RED:"https://obj.pipi.cn/festatic/common/image/a9a1f1cfd2d9b7de9fdd4f4e7577db26.png",BLUE:"https://obj.pipi.cn/festatic/common/image/a9cd8827b4c7663c9bbacc8892593517.png"},VOTE_ORIGIN:{startX:27,startY:155},IMG_CONFIG:{MASK:"https://obj.pipi.cn/festatic/common/image/dd16e9fbde669f656b20f1a396ed714e.png",MASKMINI:"https://obj.pipi.cn/festatic/common/image/cda9a643c5945cb545e39ca4d3d486d6.png",JING:"https://obj.pipi.cn/festatic/common/image/5293d53960a084087b8599c194d42c0b.png",LOGO:"https://obj.pipi.cn/festatic/common/image/6e3ee53a0c36f2f6531faf982ebb6862.png",UPCOUNT:"https://obj.pipi.cn/festatic/common/image/01e0bef6d336ca47b5e15ce4c101ff01.png",REPLY:"https://obj.pipi.cn/festatic/common/image/4f679a3f7b77817bacde68f178dc6900.png",REDJING:"https://obj.pipi.cn/festatic/common/image/cfd7840147c2725c09aea2761e190475.png"},MOVIE_PHOTO:"https://obj.pipi.cn/festatic/common/image/906036577618e5416d33e0a7b73d9811.png",UGC_TYPE:{11:"movie",74:"discussion"},TOPIC_TYPE:{1:"https://p1.meituan.net/scarlett/e7abf18593ea1bcfa81fbe5c66b7ce002482.png",2:"https://p1.meituan.net/scarlett/f0b5e4a391962642a315dde146d6218b4339.png",3:"https://p0.meituan.net/scarlett/b565b17c9a94f42a91832ba0b872ff3a2759.png"},ROCK_CONFIG:{COMMENT_LIST:{activityKey:"0+Q7AaaTnLL5duDvRVjW4y5eA/Cs9/0M",activityId:"C56CF46051142C58A7FC5576F86B883C"},COMMENT_DETAIL:{activityKey:"0+Q7AaaTnLL5duDvwpwaMc5Ol7Lts+Fd",activityId:"DAED5695C7F42F9BF8F07CD363B7A6F0"},TOPIC_HOT_LIST:{activityKey:"0+Q7AaaTnLL5duDvCWPFmUQHkIn+OUzH",activityId:"26E456BE96DDD3FB2B0EACBEE38AF7B8"}},TOPIC_VAL_TYPE:{1:"top",2:"vote",3:"new"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/static/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/static/_layout.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}var e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],r=!0,d=!1,n=void 0;try{for(var o,a=t[Symbol.iterator]();!(r=(o=a.next()).done)&&(i.push(o.value),!e||i.length!==e);r=!0);}catch(t){d=!0,n=t}finally{try{!r&&a.return&&a.return()}finally{if(d)throw n}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("./_constant"),r=i.DRAW_TYPE,d=i.ROCK_CONFIG,n=i.IMG_CONFIG,o=require("./_vote").getVote,a=require("./_common"),h=a.toRpx,x=a.getTextWidth,l=a.cutstr,g=a.getPrefixInfo,y=h(25);module.exports={getTopicShare:function(i,a){var f=i.type,p=void 0===f?r.Info:f;return parseInt(p)===r.Info?function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=e.qrCode,a=e.nick,l=e.avatarUrl,f=e.levelUrl,p=e.replyCount,u=e.viewcount,w=e.upCount,c=e.movieName,m=e.topicBg,s=e.topicBlurBg,A=e.posterUrl,z=e.sc,F=e.pubDesc,T=e.topicName,I=e.wish,S=e.cat,C=e.isMyComment,v=e.vote,b=e.showMyVote,R=e.textList,B=e.imaxUrl,M=x(a,"24px PingFangSC-Medium"),H=g({sc:z,wish:I,cat:S}),P=H.prefix,L=H.suffix,W=H.prefixColor,N=H.suffixColor,O=H.prefixWidth,G=R.length,U=36*(G-2),D=U+12,E=o(v),k=E.voteOffset,J=E.drawData,_=v&&v.showVote&&k>0,Z=b?y:0;_&&(D=D+Z+k);var K,V,q,Y={width:750,height:1020+D+25,imgArr:[{drawType:"image",url:m,x:30,y:30,width:690,height:358,zIndex:2,id:2,borderTopLeftRadius:32,borderTopRightRadius:32},{drawType:"image",url:n.MASK,x:30,y:30,width:690,height:358,zIndex:3,id:15},{drawType:"image",url:n.JING,x:60,y:_?194:272,width:32,height:32,zIndex:5,id:3},{drawType:"image",url:n.LOGO,x:60,y:60,width:142,height:32,zIndex:5,id:5},{drawType:"image",url:n.UPCOUNT,x:506,y:446+k+6,width:36,height:36,zIndex:11,id:11},{drawType:"image",url:n.REPLY,x:588,y:446+k+6,width:36,height:36,zIndex:12,id:12},{drawType:"image",url:A,x:54,y:632+D,width:96,height:134,zIndex:27,id:27,borderRadius:8},{drawType:"image",url:f,x:158+M+20,y:452+k+(B?-14:6),width:68,height:28,zIndex:34,id:34},{drawType:"image",url:r,x:218,y:632+D+220,width:130,height:130,zIndex:34,id:134}],rectArr:[{drawType:"rect",x:30,y:388,height:632+D-230,width:690,zIndex:2,id:1,backgroundColor:"#F1F1F1",borderBottomLeftRadius:20,borderBottomRightRadius:20},{drawType:"rect",x:54,y:412+k,height:192+U+Z+12,width:642,zIndex:7,id:7,borderRadius:16,backgroundColor:"#fff"},{drawType:"rect",x:206,y:632+D+208,height:154,width:338,zIndex:31,id:31,backgroundColor:"rgba(255,255,255,0.16)",borderRadius:8}],avatarArr:[{drawType:"avatar",x:110,y:464+k+6,zIndex:8,radius:36,url:l,id:8}],circleArr:[],textArr:[{drawType:"text",x:100,y:_?190:268,zIndex:4,color:"#fff",text:T,fontFamily:"PingFangSC-Medium",fontSize:40,textAlign:"left",textBaseline:"top",id:4,lineHeight:40,width:150,height:40},{drawType:"text",x:60,y:_?258:347,zIndex:6,color:"#fff",text:u,fontFamily:"PingFangSC-Medium",fontSize:24,textAlign:"left",id:6,width:112.6,height:22,lineHeight:22},{drawType:"text",x:158,y:466+k+(B?-12:6),zIndex:9,color:"#000",text:a,fontFamily:"PingFangSC-Medium",fontSize:24,textAlign:"left",id:9,lineHeight:24,paddingRight:50,width:50,height:24,row:1},{drawType:"text",x:531.6,y:450+k+6,zIndex:13,color:"#999",text:w,fontFamily:"URWDIN-Medium",fontSize:16,textAlign:"left",id:13,width:24.04998779296875,height:16},{drawType:"text",x:622,y:450+k+6,zIndex:14,color:"#999",text:p,fontFamily:"URWDIN-Medium",fontSize:16,textAlign:"left",id:14,width:12,height:16},{drawType:"text",x:166,y:632+D+115,zIndex:28,color:"#666666",fontFamily:"PingFangSC-Regular",text:F,fontSize:26,textAlign:"left",id:28,fontWeight:"400",lineHeight:26,width:101.4,height:26},{drawType:"text",x:166,y:632+D+24,zIndex:29,color:"#333",text:c,fontFamily:"PingFangSC-Medium",fontSize:34,textAlign:"left",id:29,fontWeight:"500",width:30,height:34},{drawType:"text",x:166,y:632+D+71,zIndex:30,color:W,fontFamily:"PingFangSC-Regular",text:P,fontSize:26,textAlign:"left",id:30,lineHeight:26,width:51,height:26},{drawType:"text",x:166+O+10,y:632+D+71,zIndex:30,color:N,text:L,fontFamily:"PingFangSC-Regular",fontSize:26,textAlign:"left",id:231,lineHeight:26,width:51,height:26},{drawType:"text",x:360,y:632+D+252,zIndex:32,color:"#FFFFFF",text:"猫眼热议分享",fontFamily:"FZLTHJW--GB1-0",fontSize:20,textAlign:"left",textBaseline:"top",id:32,lineHeight:18,width:60,height:18},{drawType:"text",x:360,y:632+D+318,zIndex:33,color:"#FFFFFF",text:"微信扫码查看更多",fontFamily:"FZLTHJW--GB1-0",fontSize:20,textAlign:"left",textBaseline:"bottom",id:33,width:80,height:20}],lineArr:[],shapeArr:[]};(B&&Y.imgArr.push({drawType:"image",url:B,x:158,y:478+k,width:98,height:26,zIndex:34,id:601}),J)&&(J.rectArr&&(K=Y.rectArr).push.apply(K,t(J.rectArr)),J.textArr&&(V=Y.textArr).push.apply(V,t(J.textArr)),J.imgArr&&(q=Y.imgArr).push.apply(q,t(J.imgArr)));var j=e.commentVoteInfo,Q=j&&j.id>0&&b,X=Q&&b?y:0;if(R&&R.length>0&&R.map((function(t,e){Y.textArr.push({drawType:"text",x:74,y:522+k+X+36*e+12,zIndex:10,color:"#999",text:t,fontSize:24,textAlign:"left",textBaseline:"top",id:10+e,lineHeight:40,fontFamily:"PingFangSC-Regular",width:598,height:40})})),Q){var $=508+k+10+12;Y.imgArr.push({drawType:"image",url:j.img,x:h(39),y:$+h(2),width:h(10),height:h(10),zIndex:19,id:19}),Y.textArr.push({drawType:"text",x:h(52),y:$,zIndex:27,color:j.color,text:"我投：",fontSize:h(15),textAlign:"left",textBaseline:"top",id:201,fontFamily:"PingFangSC-Medium",height:h(15)}),Y.textArr.push({drawType:"text",x:h(97),y:$,zIndex:27,color:"#000",text:j.choice,fontSize:h(15),textAlign:"left",textBaseline:"top",id:201,fontFamily:"PingFangSC-Medium",width:20,height:h(15)})}return i&&(Y.imgArr.push({drawType:"image",url:s,x:0,y:0,width:750,height:1020+D+25,zIndex:-1,id:144,blur:24}),Y.rectArr.push({drawType:"rect",x:0,y:0,width:750,backgroundColor:"rgba(0,0,0,0.5)",height:1020+D+25,zIndex:0,id:244})),C&&(Y.rectArr.push({drawType:"rect",x:82,y:480+k+12,height:26,width:56,zIndex:26,id:200,backgroundColor:"#FFF6E3",borderRadius:13}),Y.textArr.push({drawType:"text",x:92,y:493+k+12,zIndex:27,color:"#EB8D00",text:"我的",fontSize:18,textAlign:"left",id:201,fontFamily:"PingFangSC-Medium",width:20,height:18})),{activityKey:d.COMMENT_DETAIL.activityKey,activityId:d.COMMENT_DETAIL.activityId,drawData:Y}}(i,a):function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=i.list,f=void 0===a?[]:a,p=i.qrCode,u=i.movieName,w=i.topicBg,c=i.topicBlurBg,m=i.posterUrl,s=i.sc,A=i.pubDesc,z=i.topicName,F=i.viewcount,T=i.wish,I=i.total,S=i.cat,C=i.vote,v=g({sc:s,wish:T,cat:S}),b=v.prefix,R=v.suffix,B=v.prefixColor,M=v.suffixColor,H=v.prefixWidth,P=e(f,1),L=P[0],W=void 0===L?null:L,N=o(C),O=N.voteOffset,G=N.drawData,U=C&&C.showVote&&O>0,D=U?2:3,E=D-1,k=0;f.map((function(t,e){e>E||(k=k+t.location.itemHeight+t.location.splitHeihgt+12)}));var J=k+O,_=x("微信扫码查看","20px FZLTHJW--GB1-0"),Z=x(I,"20px FZLTHJW--GB1-0");if(W){var K,V,q,Y={width:750,height:746+J+75,imgArr:[{drawType:"image",url:w,x:h(15),y:h(15),width:690,height:358,zIndex:2,id:2,borderTopLeftRadius:32,borderTopRightRadius:32},{drawType:"image",url:n.MASK,x:h(15),y:h(15),width:690,height:358,zIndex:3,id:15},{drawType:"image",url:n.JING,x:60,y:U?194:272,width:32,height:32,zIndex:5,id:3},{drawType:"image",url:n.LOGO,x:60,y:h(30),width:142,height:32,zIndex:5,id:5},{drawType:"image",url:m,x:54,y:412+J,width:96,height:134,zIndex:27,id:27,borderRadius:10},{drawType:"image",url:p,x:172,y:412+J+220,width:130,height:130,zIndex:34,id:134}],rectArr:[{drawType:"rect",x:30,y:378,height:192+J,width:690,zIndex:2,id:1,backgroundColor:"#F1F1F1",borderBottomLeftRadius:32,borderBottomRightRadius:32},{drawType:"rect",x:160,y:412+J+208,height:154,width:430,zIndex:131,id:31,backgroundColor:"rgba(255,255,255,0.16)",borderRadius:8}],avatarArr:[],circleArr:[],textArr:[{drawType:"text",x:100,y:U?190:268,zIndex:4,color:"#fff",text:z,fontSize:40,textBaseline:"top",textAlign:"left",id:4,lineHeight:40,width:150,height:40},{drawType:"text",x:60,y:U?258:322,zIndex:6,color:"#fff",text:F,fontSize:24,textAlign:"left",textBaseline:"top",id:6,width:112.60997009277344,height:22,lineHeight:11},{drawType:"text",x:166,y:504+J+26,zIndex:28,color:"#666666",text:A,fontFamily:"PingFangSC-Regular",fontSize:26,textAlign:"left",id:28,fontWeight:"400",lineHeight:26,width:101.43995666503906,height:26},{drawType:"text",x:166,y:412+J+22,zIndex:29,color:"#333",text:u,fontFamily:"PingFangSC-Medium",fontSize:34,textAlign:"left",id:29,fontWeight:"500",height:34},{drawType:"text",x:166,y:472+J+13,zIndex:30,color:B,text:b,fontSize:26,textAlign:"left",id:30,lineHeight:26,width:51.65997314453125,height:26},{drawType:"text",x:166+H,y:472+J+13,zIndex:30,color:M,fontFamily:"PingFangSC-Regular",text:R,fontSize:26,textAlign:"left",id:30,lineHeight:26,width:51.6,height:26},{drawType:"text",x:314,y:412+J+252,zIndex:32,color:"#FFFFFF",fontFamily:"FZLTHJW--GB1-0",text:"猫眼热议分享",textBaseline:"top",fontSize:20,textAlign:"left",id:32,lineHeight:18,width:60,height:18},{drawType:"text",x:314,y:412+J+318,zIndex:33,color:"#FFFFFF",text:"微信扫码查看",fontFamily:"FZLTHJW--GB1-0",fontSize:20,textBaseline:"bottom",textAlign:"left",id:33,width:80,height:20},{drawType:"text",x:314+_+8,y:412+J+318,zIndex:33,color:"#FAAF00",text:I,fontFamily:"FZLTHJW--GB1-0",fontSize:20,textAlign:"left",textBaseline:"bottom",id:133,width:80,height:20},{drawType:"text",x:314+_+Z+25,y:412+J+318,zIndex:134,color:"#fff",text:"篇内容",fontFamily:"FZLTHJW--GB1-0",fontSize:20,textAlign:"left",textBaseline:"bottom",id:33,width:80,height:20}],lineArr:[],shapeArr:[]};if(G)G.rectArr&&(K=Y.rectArr).push.apply(K,t(G.rectArr)),G.textArr&&(V=Y.textArr).push.apply(V,t(G.textArr)),G.imgArr&&(q=Y.imgArr).push.apply(q,t(G.imgArr));var j=0;return f.map((function(t,e){if(!(e>D-1)){var i=x(t.nick,"24px PingFangSC-Medium"),r=t.commentVoteInfo,d=t.imaxUrl,o=r&&r.id>0&&t.showMyVote,a=O+j;t.isMyComment&&(Y.rectArr.push({drawType:"rect",x:82,y:480+a+12,height:26,width:56,zIndex:26,id:200,backgroundColor:"#FFF6E3",borderRadius:13}),Y.textArr.push({drawType:"text",x:92,y:493+a+12,zIndex:27,color:"#EB8D00",text:"我的",fontSize:18,textAlign:"left",id:201,fontFamily:"PingFangSC-Medium",width:20,height:18})),d&&Y.imgArr.push({drawType:"image",url:d,x:158,y:478+a,width:98,height:26,zIndex:34,id:600+e}),o&&(Y.imgArr.push({drawType:"image",url:r.img,x:h(39),y:480+a+h(23)+12,width:h(10),height:h(10),zIndex:19,id:19}),Y.textArr.push({drawType:"text",x:h(52),y:480+a+h(20)+12,zIndex:27,color:r.color,text:"我投：",fontSize:h(15),textAlign:"left",textBaseline:"top",id:201,fontFamily:"PingFangSC-Medium",height:h(15)}),Y.textArr.push({drawType:"text",x:h(97),y:480+a+h(20)+12,zIndex:27,color:"#000",text:l(r.choice,22),fontSize:h(15),textAlign:"left",textBaseline:"top",id:201,fontFamily:"PingFangSC-Medium",width:20,height:h(15)})),t.textList.map((function(t,e){var i=a+40*e+(o?y:0)+12;Y.textArr.push({drawType:"text",x:80,y:534+i,zIndex:110+e,color:"#999",text:t,fontFamily:"PingFangSC-Regular",fontSize:24,textAlign:"left",id:10+e,lineHeight:40,width:598,height:40})})),Y.textArr.push({drawType:"text",x:622,y:444+a+8-2+6,zIndex:22,color:"#999",text:t.replyCount||"",fontFamily:"URWDIN-Medium",fontSize:16,textAlign:"left",id:22,width:12,height:16}),Y.textArr.push({drawType:"text",x:531.6,y:444+a+8-2+6,zIndex:21,color:"#999",text:t.upCount||"",fontFamily:"PingFangSC-Medium",fontSize:16,textAlign:"left",id:21,width:24,height:16}),Y.textArr.push({drawType:"text",x:158,y:466+a+(d?-12:6),zIndex:18,color:"#000",text:t.nick||"",fontFamily:"PingFangSC-Medium",fontSize:24,textAlign:"left",id:18,width:50,height:24}),Y.avatarArr.push({drawType:"avatar",x:110,y:464+a+6,zIndex:17,radius:36,url:t.avatarUrl,id:17}),Y.imgArr.push({drawType:"image",url:t.levelUrl||"",x:158+i+20,y:452+a+(d?-14:6),width:68,height:28,zIndex:35,id:35}),Y.imgArr.push({drawType:"image",url:n.UPCOUNT,x:506,y:446+a+6,width:36,height:36,zIndex:19,id:19}),Y.imgArr.push({drawType:"image",url:n.REPLY,x:588,y:446+a+6,width:36,height:36,zIndex:20,id:20}),Y.rectArr.push({drawType:"rect",x:54,y:410+a,height:t.location.itemHeight+12,width:642,zIndex:7,id:7,borderRadius:h(8),backgroundColor:"#fff"}),j+=t.location.itemHeight+t.location.splitHeihgt+12}})),r&&(Y.imgArr.push({drawType:"image",url:c,x:0,y:0,width:750,height:746+J+75,zIndex:-1,id:144,blur:24}),Y.rectArr.push({drawType:"rect",x:0,y:0,width:750,backgroundColor:"rgba(0,0,0,0.5)",height:746+J+75,zIndex:0,id:244})),{activityKey:d.COMMENT_LIST.activityKey,activityId:d.COMMENT_LIST.activityId,drawData:Y}}}(i,a)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/static/_layout.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/static/_topic_list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("./_constant"),e=t.ROCK_CONFIG,i=t.IMG_CONFIG,r=require("./_topic_list_vote").getVote,n=require("./_common").getPrefixInfo,o=require("./_common"),a=o.toRpx,g=o.getTextWidth,d=o.cutstr,x=o.get2RowsList,h=o.mergeDraw,l=121,u=135,F=91,p=4,y=65,f=174,c=146,w=62,s=function(t,e){var r=t.topicName,n=t.tag,o=t.countText,x=d(r,32),h=g(x,"30px PingFangSC-Medium"),l=2===t.tagOriginal?26:15;return{imgArr:[{drawType:"image",url:i.REDJING,x:a(32),y:e+a(14),width:a(12),height:a(12),zIndex:10},{drawType:"image",url:n,x:a(47)+h+15,y:e+a(13),width:a(l),height:a(15),zIndex:5}],textArr:[{drawType:"text",x:a(47),y:e+a(12),zIndex:1105,color:"#333333",text:x,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(15),textAlign:"left",lineHeight:a(15),width:150,height:a(15)},{drawType:"text",x:a(47),y:e+a(37),zIndex:1105,color:"#666666",text:o,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(11),textAlign:"left",lineHeight:a(11),width:150,height:a(11)}],rectArr:[]}},m=function(t,e){var i=x(t.content,2,283),r=i.length>1,n=d(t.nick,20),o=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(47)},h=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(e)},l=t.replyCount>0,u=t.upCount>0,F=t.upCount+"赞",p=t.replyCount+"评论",y=u?g(F,"22px PingFangSC-Regular"):0,f=l?g(p,"22px PingFangSC-Regular"):0,c=a(l?20:10),w=o(298)-c-f-y,s=o(298)-a(10)-f,m=g(n,"24px PingFangSC-Medium"),T={imgArr:[],textArr:[{drawType:"text",x:o(11),y:h(11),zIndex:1e3,color:"#666666",text:n,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(12),textAlign:"left",lineHeight:a(12),width:150,height:a(12)},{drawType:"text",x:o(19)+m,y:h(12),zIndex:125,color:"#F03D37",text:"热评",fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(9),textAlign:"left",lineHeight:a(9),width:150,height:a(9)}],rectArr:[{drawType:"rect",x:o(),y:h(),height:a(r?72:54),width:a(303),zIndex:10,backgroundColor:"#F5F5F5",borderRadius:a(8)},{drawType:"rect",x:o(16)+m-a(2),y:h(10),height:a(13),width:a(28),zIndex:120,backgroundColor:"#F5E2E2",borderTopLeftRadius:a(6.5),borderTopRightRadius:a(6.5),borderBottomLeftRadius:a(2),borderBottomRightRadius:a(6.5)}]};return t.replyCount>0&&T.textArr.push({drawType:"text",x:s,y:h(11),zIndex:1e3,color:"#999999",text:""+p,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(11),textAlign:"left",lineHeight:a(11),width:150,height:a(11)}),t.upCount>0&&T.textArr.push({drawType:"text",x:w,y:h(11),zIndex:1e3,color:"#999999",text:F,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(11),textAlign:"left",lineHeight:a(11),width:150,height:a(11)}),i&&i.length>0&&i.map((function(t,e){var i=18*e;T.textArr.push({drawType:"text",x:o(10),y:h(29+i),zIndex:1e3,color:"#666666",text:t,fontFamily:"PingFangSC-Regular",textBaseline:"top",fontSize:a(12),textAlign:"left",lineHeight:a(12),width:150,height:a(12)})})),{hotDraw:T,isTwoRows:r}},T=function(t,e){var i=x(t.content,2,283),r=i.length>1,n=d(t.nick,20),o=g(n,"24px PingFangSC-Medium"),h=t.vipInfo&&t.vipInfo.length>0,l=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(47)},u=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(e)},F=t.upCount+"赞",p=t.replyCount+"评论",y=t.replyCount>0,f=t.upCount>0?g(F,"22px PingFangSC-Regular"):0,c=y?g(p,"22px PingFangSC-Regular"):0,w=a(y?20:10),s=l(303)-w-c-f-5,m=l(303)-a(10)-c-5,T={avatarArr:[{drawType:"avatar",x:l(25),y:u(),zIndex:18,radius:30,url:t.avatarUrl}],imgArr:[],textArr:[{drawType:"text",x:l(11),y:u(21),zIndex:18,color:"#666666",text:n,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(12),textAlign:"left",lineHeight:a(12),width:150,height:a(12)}],rectArr:[{drawType:"rect",x:l(),y:u(),height:a(r?82:64),width:a(303),zIndex:10,backgroundColor:"#F5F5F5",borderRadius:a(8)}]};if(t.upCount>0&&T.textArr.push({drawType:"text",x:s,y:u(21),zIndex:18,color:"#999999",text:F,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(11),textAlign:"left",lineHeight:a(11),width:150,height:a(11)}),t.replyCount>0&&T.textArr.push({drawType:"text",x:m,y:u(21),zIndex:18,color:"#999999",text:p,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(11),textAlign:"left",lineHeight:a(11),width:150,height:a(11)}),i&&i.length>0&&i.map((function(t,e){var i=18*e;T.textArr.push({drawType:"text",x:l(10),y:u(39+i),zIndex:18,color:"#666666",text:t,fontFamily:"PingFangSC-Regular",textBaseline:"top",fontSize:a(12),textAlign:"left",lineHeight:a(12),width:150,height:a(12)})})),h){var z=g(t.vipInfo,"24px PingFangSC-Medium");T.textArr.push({drawType:"text",x:l(24)+o,y:u(21),zIndex:20,color:"#FFFFFF",text:t.vipInfo,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontSize:a(9),textAlign:"left",lineHeight:a(9),width:150,height:a(9)}),T.rectArr.push({drawType:"rect",x:l(22)+o-a(2),y:u(19),height:a(13),width:a(5)+z,zIndex:18,backgroundColor:"#F03D37",borderTopLeftRadius:a(6.5),borderTopRightRadius:a(6.5),borderBottomLeftRadius:a(2),borderBottomRightRadius:a(6.5)})}return{drawMajor:T,isTwoRows:r}},z=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments[1],i=t.nm,r=t.posterUrl,o=t.sc,g=t.pubDesc,x=t.wish,h=t.cat,l=d(i,32),u=n({sc:o,wish:x,cat:h}),F=u.prefix,p=u.suffix,y=u.prefixColor,f=u.suffixColor,c=u.prefixWidth,w=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(15)},s=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(e)};return{avatarArr:[],imgArr:[{drawType:"image",url:r,x:w(12),y:s(12),width:96,height:134,zIndex:27,borderRadius:8}],textArr:[{drawType:"text",x:w(68),y:a(e+16),zIndex:29,color:"#333",text:l,fontFamily:"PingFangSC-Medium",fontSize:a(17),textAlign:"left",fontWeight:"500",textBaseline:"top",height:a(17)},{drawType:"text",x:w(68),y:a(e+41),zIndex:30,color:y,text:F,textBaseline:"top",fontSize:26,textAlign:"left",lineHeight:26,width:51.65997314453125,height:26},{drawType:"text",x:w(68)+c,y:a(e+41),zIndex:30,color:f,fontFamily:"PingFangSC-Regular",text:p,fontSize:26,textAlign:"left",lineHeight:26,textBaseline:"top",width:51.6,height:26},{drawType:"text",x:w(68),y:a(e+62),zIndex:28,color:"#666666",fontFamily:"PingFangSC-Regular",textBaseline:"top",text:g,fontSize:26,textAlign:"left",fontWeight:"400",lineHeight:26,width:101.4,height:26}],rectArr:[{drawType:"rect",x:w(),y:s(),height:a(91),width:a(345),zIndex:5,backgroundColor:"#FFFFFF",borderBottomLeftRadius:a(16),borderBottomRightRadius:a(16)}]}},A=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments[1],i=t.qrCode,r=t.commentCount,n=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(80)},o=function(){return a(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)+a(e+25)},d=g(r,"22px FZLTHJW--GB1-0");return{avatarArr:[],imgArr:[{drawType:"image",url:i,x:n(6),y:o(6),width:a(65),height:a(65),zIndex:27}],textArr:[{drawType:"text",x:n(77),y:o(22),zIndex:29,color:"#FFFFFF",text:"猫眼热议分享",fontFamily:"FZLTHJW--GB1-0",fontSize:a(11),textAlign:"left",textBaseline:"top",height:a(11)},{drawType:"text",x:n(77),y:o(22),zIndex:29,color:"#FFFFFF",text:"猫眼热议分享",fontFamily:"FZLTHJW--GB1-0",fontSize:a(11),textAlign:"left",textBaseline:"top",height:a(11)},{drawType:"text",x:n(77),y:o(55),zIndex:29,color:"#FFFFFF",text:"微信扫码查看",fontFamily:"FZLTHJW--GB1-0",fontSize:a(11),textAlign:"left",textBaseline:"bottom",height:a(11)},{drawType:"text",x:n(145),y:o(55),zIndex:29,color:"#FAAF00",text:r,fontFamily:"FZLTHJW--GB1-0",fontSize:a(11),textAlign:"left",textBaseline:"bottom",height:a(11)},{drawType:"text",x:n(145)+d+a(5),y:o(55),zIndex:29,color:"#FFFFFF",text:"篇内容",fontFamily:"FZLTHJW--GB1-0",fontSize:a(11),textAlign:"left",textBaseline:"bottom",height:a(11)}],rectArr:[{drawType:"rect",x:n(),y:o(),height:a(77),width:a(215),zIndex:5,backgroundColor:"rgba(255,255,255,0.16)",borderRadius:8}]}};module.exports={getShareImage:function(t,n){return function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=t.topicList,g=void 0===o?[]:o,d=t.topicBg,x=t.topicBlurBg,I=t.count,C=t.commentCount,S={width:750,height:a(700),imgArr:[{drawType:"image",url:d,x:a(15),y:a(15),width:a(345),height:a(106),zIndex:2,borderTopLeftRadius:a(16),borderTopRightRadius:a(16)},{drawType:"image",url:i.MASKMINI,x:a(15),y:a(15),width:a(345),height:a(106),zIndex:4},{drawType:"image",url:i.LOGO,x:a(30),y:a(45),width:a(89),height:a(20),zIndex:5}],rectArr:[],avatarArr:[],circleArr:[],textArr:[{drawType:"text",x:a(30),y:a(80),zIndex:5,color:"rgba(255,255,255,0.8)",text:I+"个话题 | "+C+"条讨论",fontFamily:"PingFangSC-Regular",fontSize:a(11),textAlign:"left",fontWeight:"400",textBaseline:"top",width:150,height:a(11)}],lineArr:[],shapeArr:[]},v=l;return g.map((function(t,e){if(!(e>2)){if(h(S,s(t,a(v))),"vote"==t.renderTag){var i={startX:47,startY:v+w},n=r(t.vote,i),o=n.voteDraw,g=n.voteHeight;S.rectArr.push({drawType:"rect",x:a(15),y:a(v),height:a(g+74),width:a(345),zIndex:3,backgroundColor:"#FFFFFF"}),h(S,o),v=v+w+g+12}else if("hot"==t.renderTag){var d=m(t.hotComment,v+62),x=d.hotDraw,l=d.isTwoRows;h(S,x);var u=l?c:c-18;S.rectArr.push({drawType:"rect",x:a(15),y:a(v),height:a(u),width:a(345),zIndex:5,backgroundColor:"#FFFFFF"}),v+=u}else if("major"==t.renderTag){var F=T(t.majorComment,v+80),z=F.drawMajor,A=F.isTwoRows;h(S,z);var I=A?f:f-18;S.rectArr.push({drawType:"rect",x:a(15),y:a(v),height:a(I),width:a(345),zIndex:5,backgroundColor:"#FFFFFF"}),v+=I}else S.rectArr.push({drawType:"rect",x:a(15),y:a(v),height:a(65),width:a(345),zIndex:5,backgroundColor:"#FFFFFF"}),v+=y;S.rectArr.push({drawType:"rect",x:a(15),y:a(v),height:a(4),width:a(345),zIndex:5,backgroundColor:"#F5F5F5"}),v+=p}})),h(S,z(t,v)),h(S,A(t,v+=F)),(v+=u)&&(S.height=a(v)),n&&(S.imgArr.push({drawType:"image",url:x,x:0,y:0,width:750,height:a(v),zIndex:-1,blur:24}),S.rectArr.push({drawType:"rect",x:0,y:0,width:750,backgroundColor:"rgba(0,0,0,0.5)",height:a(v),zIndex:0})),{activityKey:e.TOPIC_HOT_LIST.activityKey,activityId:e.TOPIC_HOT_LIST.activityId,drawData:S}}(t,n)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/static/_topic_list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/static/_topic_list_vote.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],r=!0,o=!1,n=void 0;try{for(var h,g=t[Symbol.iterator]();!(r=(h=g.next()).done)&&(i.push(h.value),!e||i.length!==e);r=!0);}catch(t){o=!0,n=t}finally{try{!r&&g.return&&g.return()}finally{if(o)throw n}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e=require("./_common").toRpx,i=require("./_constant"),r=i.VOTE_TYPE,o=i.VOTE_PK_BG,n=require("./_common").cutstr;module.exports={getVote:function(i,h){var g=function(t){return e(t)+e(h.startX)},l=function(t){return e(t)+e(h.startY)},a=i.isShowTitle,x=i.title,d=i.renderNumber,y=i.renderTime,u=i.type,m=i.maoyanVoteOptionVOS,f=r.PK===u,c=m.length,p=!f&&2===c,s=!f&&3===c,F=!f&&c>3,w={title:{x:10,y:15,height:15,fontSize:15,fontFamily:"PingFangSC-Regular",color:"#333333"},joiner:{x:10,y:a?40:15,height:11,fontSize:11,fontFamily:"PingFangSC-Regular",color:"#666666"},question:{x:10,y:a?66:40,height:35,moreHeight:13,width:285,pkWidth:143.7,radius:17.5,fontSize:13,fontFamily:"PingFangSC-Regular",bgColor:"#FFFFFF",color:"#666666",pkColor:"#FFFFFF",textHeight:18},spliter:{mt9:9,mt10:10,mt11:11,mt12:12},bgHeihgt:0,bgColor:"#F5F5F5",bgRadius:8,bgWidth:305},z=w.question,b=w.spliter,S=null;f?S=[z.y,z.height,b.mt12]:p?S=[z.y,z.height,b.mt10,z.height,b.mt12]:s?S=[z.y,z.height,b.mt10,z.height,b.mt10,z.height,b.mt12]:F&&(S=[z.y,z.height,b.mt10,z.height,b.mt12,z.moreHeight,b.mt12]),S.map((function(t){w.bgHeihgt+=t})),w.offsetHeihgt=e(w.bgHeihgt-5);var H={imgArr:[],rectArr:[{drawType:"rect",x:e(h.startX),y:e(h.startY),height:e(w.bgHeihgt),width:e(w.bgWidth),zIndex:4,id:921,backgroundColor:w.bgColor,borderRadius:e(w.bgRadius)}],textArr:[{drawType:"text",x:g(w.joiner.x),y:l(w.joiner.y),zIndex:5,color:w.joiner.color,text:d+"人参与 | "+y,fontFamily:w.joiner.fontFamily,textBaseline:"top",fontSize:e(w.joiner.fontSize),textAlign:"left",id:4,lineHeight:e(w.joiner.height),width:150,height:e(w.joiner.height)}]};if(a&&H.textArr.push({drawType:"text",x:g(w.title.x),y:l(w.title.y),zIndex:5,textBaseline:"top",color:w.title.color,text:x,fontFamily:w.title.fontFamily,fontSize:e(w.title.fontSize),textAlign:"left",id:4,lineHeight:e(w.title.height),width:150,height:e(w.title.height)}),f){var A=t(m,2),T=A[0],v=A[1],k=z.pkWidth/2-8,C=z.pkWidth+z.pkWidth/2-8,I={x:z.x+k,y:z.y+b.mt11},j={x:z.x+C,y:z.y+b.mt11};H.imgArr.push({drawType:"image",url:o.RED,x:g(z.x-2),y:l(z.y),width:e(w.question.pkWidth),height:e(w.question.height),zIndex:5,id:15}),H.imgArr.push({drawType:"image",url:o.BLUE,x:g(z.x+z.pkWidth-9),y:l(z.y),width:e(w.question.pkWidth),height:e(w.question.height),zIndex:5,id:141}),H.textArr.push({drawType:"text",x:g(I.x),y:l(I.y),zIndex:20,color:z.pkColor,text:n(T.content,15),fontFamily:z.fontFamily,fontSize:e(z.fontSize),textAlign:"center",textBaseline:"top",id:1112,lineHeight:e(z.height),width:150,height:e(z.height)}),H.textArr.push({drawType:"text",x:g(j.x),y:l(j.y),zIndex:20,textAlign:"center",textBaseline:"top",color:z.pkColor,text:n(v.content,15),fontFamily:z.fontFamily,fontSize:e(z.fontSize),id:4,lineHeight:e(z.height),width:150,height:e(z.height)})}else{var q=F?m.slice(0,2):m;if(q.map((function(t,i){var r=i*(z.height+b.mt10),o=z.height/2,h=z.x+z.width/2,a=z.y+r+o,x=z.x,d=z.y+r;H.rectArr.push({drawType:"rect",x:g(x),y:l(d),height:e(z.height),width:e(z.width),zIndex:5,id:1,backgroundColor:z.bgColor,borderRadius:e(z.radius)}),H.textArr.push({drawType:"text",x:g(h),y:l(a),zIndex:6,color:z.color,text:n(t.content,23),fontFamily:z.fontFamily,fontSize:e(z.fontSize),textAlign:"center",id:4,lineHeight:e(z.textHeight),width:150,height:e(z.textHeight)})})),F){var R=q.length,W=z.height*R,B=(R-1)*b.mt10,E=z.x+z.width/2,P=z.y+W+B+b.mt12;H.textArr.push({drawType:"text",x:g(E),y:l(P),zIndex:5,color:z.color,text:"更多",fontFamily:z.fontFamily,fontSize:e(z.fontSize),textAlign:"center",textBaseline:"top",id:4,lineHeight:e(z.textHeight),width:150,height:e(z.textHeight)})}}return{voteHeight:w.bgHeihgt,voteDraw:H}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/static/_topic_list_vote.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/static/_vote.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],r=!0,o=!1,n=void 0;try{for(var h,g=t[Symbol.iterator]();!(r=(h=g.next()).done)&&(i.push(h.value),!e||i.length!==e);r=!0);}catch(t){o=!0,n=t}finally{try{!r&&g.return&&g.return()}finally{if(o)throw n}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e=require("./_common").toRpx,i=require("./_constant"),r=i.VOTE_TYPE,o=i.VOTE_ORIGIN,n=i.VOTE_PK_BG,h=require("./_common").cutstr,g=function(t){return e(t)+e(o.startX)},l=function(t){return e(t)+e(o.startY)};module.exports={getVote:function(i){if(!i)return{voteOffset:0,drawData:null};if(!i.showVote)return{voteOffset:0,drawData:null};var a=i.isShowTitle,x=i.title,d=i.number,y=i.type,f=i.maoyanVoteOptionVOS,u=r.PK===y,m=f.length,s=!u&&2===m,p=!u&&3===m,c=!u&&m>3,F={title:{x:12,y:15,height:15,fontSize:15,fontFamily:"PingFangSC-Regular",color:"#333333"},joiner:{x:12,y:a?40:15,height:11,fontSize:11,fontFamily:"PingFangSC-Regular",color:"#666666"},question:{x:12,y:a?66:40,height:35,moreHeight:13,width:297,pkWidth:153.7,radius:17.5,fontSize:13,fontFamily:"PingFangSC-Regular",bgColor:"#F2F2F2",color:"#666666",pkColor:"#FFFFFF",textHeight:18},spliter:{mt9:9,mt10:10,mt11:11,mt15:15},bgHeihgt:0,bgColor:"#FFFFFF",bgRadius:8,bgWidth:321,topOverHeight:34,offsetHeihgt:0};0===d&&(F.question.y=F.question.y-21);var w=F.question,z=F.spliter,H=null;u?H=[w.y,w.height,z.mt15]:s?H=[w.y,w.height,z.mt10,w.height,z.mt15]:p?H=[w.y,w.height,z.mt10,w.height,z.mt10,w.height,z.mt15]:c&&(H=[w.y,w.height,z.mt10,w.height,z.mt15,w.moreHeight,z.mt15]),H.map((function(t){F.bgHeihgt+=t})),F.offsetHeihgt=e(F.bgHeihgt-F.topOverHeight-5);var S={imgArr:[],rectArr:[{drawType:"rect",x:e(o.startX),y:e(o.startY),height:e(F.bgHeihgt),width:e(F.bgWidth),zIndex:4,id:921,backgroundColor:F.bgColor,borderRadius:e(F.bgRadius)}],textArr:[{drawType:"text",x:g(F.joiner.x),y:l(F.joiner.y),zIndex:5,color:F.joiner.color,text:d?d+"人参与":"",fontFamily:F.joiner.fontFamily,textBaseline:"top",fontSize:e(F.joiner.fontSize),textAlign:"left",id:4,lineHeight:e(F.joiner.height),width:150,height:e(F.joiner.height)}]};if(a&&S.textArr.push({drawType:"text",x:g(F.title.x),y:l(F.title.y),zIndex:5,textBaseline:"top",color:F.title.color,text:x,fontFamily:F.title.fontFamily,fontSize:e(F.title.fontSize),textAlign:"left",id:4,lineHeight:e(F.title.height),width:150,height:e(F.title.height)}),u){var b=t(f,2),A=b[0],v=b[1],T=w.pkWidth/2-8,I=w.pkWidth+w.pkWidth/2-8,k={x:w.x+T,y:w.y+z.mt11},C={x:w.x+I,y:w.y+z.mt11};S.imgArr.push({drawType:"image",url:n.RED,x:g(w.x-2),y:l(w.y),width:e(F.question.pkWidth),height:e(F.question.height),zIndex:5,id:15}),S.imgArr.push({drawType:"image",url:n.BLUE,x:g(w.x+w.pkWidth-9),y:l(w.y),width:e(F.question.pkWidth),height:e(F.question.height),zIndex:5,id:141}),S.textArr.push({drawType:"text",x:g(k.x),y:l(k.y),zIndex:20,color:w.pkColor,text:h(A.content,15),fontFamily:w.fontFamily,fontSize:e(w.fontSize),textAlign:"center",textBaseline:"top",id:1112,lineHeight:e(w.height),width:150,height:e(w.height)}),S.textArr.push({drawType:"text",x:g(C.x),y:l(C.y),zIndex:20,textAlign:"center",textBaseline:"top",color:w.pkColor,text:h(v.content,15),fontFamily:w.fontFamily,fontSize:e(w.fontSize),id:4,lineHeight:e(w.height),width:150,height:e(w.height)})}else{var O=c?f.slice(0,2):f;if(O.map((function(t,i){var r=i*(w.height+z.mt10),o=w.height/2,n=w.x+w.width/2,a=w.y+r+o,x=w.x,d=w.y+r;S.rectArr.push({drawType:"rect",x:g(x),y:l(d),height:e(w.height),width:e(w.width),zIndex:5,id:1,backgroundColor:w.bgColor,borderRadius:e(w.radius)}),S.textArr.push({drawType:"text",x:g(n),y:l(a),zIndex:6,color:w.color,text:h(t.content,23),fontFamily:w.fontFamily,fontSize:e(w.fontSize),textAlign:"center",id:4,lineHeight:e(w.textHeight),width:150,height:e(w.textHeight)})})),c){var q=O.length,R=w.height*q,j=(q-1)*z.mt10,W=w.x+w.width/2,B=w.y+R+j+z.mt15;S.textArr.push({drawType:"text",x:g(W),y:l(B),zIndex:5,color:w.color,text:"更多",fontFamily:w.fontFamily,fontSize:e(w.fontSize),textAlign:"center",textBaseline:"top",id:4,lineHeight:e(w.textHeight),width:150,height:e(w.textHeight)})}}return{voteOffset:F.offsetHeihgt,drawData:S}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/static/_vote.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/commentsub/sub-package/components/likeShare/_rgbUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t={makeRGB:function(t){return["rgb(",t,")"].join("")},mapPalette:function(t){var n=[];for(var i in t)n.push(this.frmtPobj(i,t[i]));return n.sort((function(t,n){return n.count-t.count})),n},fitPalette:function(t,n){if(t.length>n)return t.slice(0,n);for(var i=t.length-1;i<n-1;i++)t.push(this.frmtPobj("0,0,0",0));return t},frmtPobj:function(t,n){return{name:this.makeRGB(t),count:n}},PALETTESIZE:10,RGBaster:{},canvasId:"",imagePath:"",options:{},retrySum:100,colors:function(t,n,i){var e=this;this.canvasId=n,this.imagePath=t,this.options=i;var a=i.width||150,r=i.height||100,s=wx.createCanvasContext(n);s.drawImage(t,0,0,a,r),s.draw(),setTimeout((function(){var t=e;wx.canvasGetImageData({canvasId:n,x:0,y:0,width:a,height:r/3,success:function(n){t.calculate(n.data,i)},fail:function(t){i.fail&&i.fail(t)}})}),300)},calculate:function(t,n){for(var i=(n=n||{}).exclude||[],e=n.paletteSize||this.PALETTESIZE,a={},r="",s=[],o=0;o<t.length;o+=4)s[0]=t[o],s[1]=t[o+1],s[2]=t[o+2],r=s.join(","),-1===s.indexOf(void 0)&&0!==t[o+3]&&-1===i.indexOf(this.makeRGB(r))&&(a[r]=r in a?a[r]+1:1);if(n.success){var u=this.fitPalette(this.mapPalette(a),e+1);if(u[0].name==u[1].name&&"rgb(0,0,0)"==u[1].name){if(!(this.retrySum--<=0))return void this.colors(this.imagePath,this.canvasId,this.options);u.length=0,u.push(this.frmtPobj("0,0,0",0)),u.push(this.frmtPobj("0,0,0",1))}n.success({dominant:u[0].name,secondary:u[1].name,palette:u.map((function(t){return t.name})).slice(1)})}},invertColor:function(t){var n=t.slice(4,t.length-1).split(",");return"rgb("+(255-n[0])+","+(255-n[1])+","+(255-n[2])+")"},rgbToHex:function(t){for(var n=t.toString().match(/\d+/g),i="#",e=0;e<3;e++)i+=("0"+Number(n[e]).toString(16)).slice(-2);return i},isLight:function(t){var n=t.toString().match(/\d+/g);return.213*n[0]+.715*n[1]+.072*n[2]>127.5}};module.exports.utils=t}();
},{isPage:false,isComponent:false,currentFile:'pages/commentsub/sub-package/components/likeShare/_rgbUtils.js'});$gwx25_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_0 || [];
function gz$gwx25_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModalStatus']])
Z([3,'discuss-input'])
Z([a,[3,'padding-bottom: '],[[7],[3,'modalBottom']],[3,'rpx']])
Z([[6],[[7],[3,'vote']],[3,'voted']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_0=true;
var x=['./pages/commentsub/components/discussInput/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/components/discussInput/_index.wxml'] = [$gwx25_XC_0, './pages/commentsub/components/discussInput/_index.wxml'];else __wxAppCode__['pages/commentsub/components/discussInput/_index.wxml'] = $gwx25_XC_0( './pages/commentsub/components/discussInput/_index.wxml' );
	;__wxRoute = "pages/commentsub/components/discussInput/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/components/discussInput/_index.js";define("pages/commentsub/components/discussInput/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../../scripts/utils"),o=(t=e)&&t.__esModule?t:{default:t},i=getApp(),a=i.require("scripts/movie").submitComment,n=require("../../../movie/scripts/comment").formatWriteComment;i.MovieComponent({properties:{fromMarket:{type:Boolean,value:!1}},data:{isIphone:!!i.isIphone,focus:!1,wordsTip:"",isCanSend:!1,isShowMyVote:!1,content:"",isHeightVersion:!1,showModalStatus:!1},ready:function(){var t=i.$systemInfo.SDKVersion,e=o.default.compareVersion(t,"2.8.2")>=0;this.setData({isHeightVersion:e})},detached:function(){wx.onKeyboardHeightChange((function(){}))},methods:{handleModalShow:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=i.page(),a=o&&o.data.topicInfo||{},n=a.vote,s=void 0===n?{}:n;if(e.id){var r=e.content,c=e.commentVoteInfo,d=void 0===c?{}:c,u=e.showVote,h={};d.id?(h=d).voted=!0:s.voted&&(h=s),this.editData=e,this.refreshStatus(r),r&&(r=r.replace(new RegExp("&ensp;","g")," ")),this.setData({content:r,vote:h.id?this.formatVote(h):{},isShowMyVote:!!h.id&&u},(function(){t.openBottomModal()}))}else this.setData({vote:s.id?this.formatVote(s):{},isShowMyVote:!!s.voted},(function(){t.openBottomModal()}))},openBottomModal:function(){var t=this,e=i.page(),o=this.data,a=o.vote,n=void 0===a?{}:a,s=o.isShowMyVote,r=e&&e.data||{},c=r.movieId,d=r.topicId;e.stats("view","b_movie_f9ec40v4_mv",{movie_id:c,topic_id:d}),e.stats("view","b_movie_awujglk0_mv",{movie_id:c,topic_id:d}),n.voted&&e.stats("view","b_movie_mprhb0zw_mv",{movie_id:c,topic_id:d,custom:{vote_id:n.id,title:n.myVote&&n.myVote.choice||"",item_id:n.myVote&&n.myVote.id||"",status:s}}),this.setData({showModalStatus:!0},(function(){t.onFocus()}))},closeBottomModal:function(){var t=this,e=this.data.content,o=i.page(),a=o&&o.data||{},n=a.movieId,s=a.topicId;o.stats("b_movie_awujglk0_mc",{movie_id:n,topic_id:s}),this.editData&&this.editData.id||!e?(this.setData({content:"",isShowMyVote:!1}),this.editData=null,this.setData({showModalStatus:!1}),o.setInputModalStatus&&o.setInputModalStatus(!1),this.onBlur()):e.length&&wx.showModal({content:"关闭后编辑内容将清空",confirmText:"确定",cancelText:"取消",success:function(e){e.confirm&&(t.setData({content:"",isShowMyVote:!1,showModalStatus:!1,isCanSend:!1}),o.setInputModalStatus&&o.setInputModalStatus(!1),t.onBlur())}})},formatVote:function(t){var e=t.maoyanVoteOptionVOS,o=void 0===e?[]:e,i=t.voted,a=t.type,n=t.voteOptions,s=void 0===n?[]:n,r=t.count;if(!o.length&&!s.length||!i)return t;var c={},d=o.length?o:s;if(1==a){var u=d[0].voted,h=u?d[0]:d[1];h.ratio||(h.ratio=Math.floor(h.count/r*100)),c.color=u?"#F03D37":"#3B9FE6",c.img=u?"https://p0.meituan.net/scarlett/5b2b5f334dc71fe45e0e76cc2d9584a7917.png":"https://p0.meituan.net/scarlett/3c6750347656b78fa270a796c0aa211b919.png",c.choice=h.content,c.showNum=h.ratio+"%",c.id=h.id}else if(2==a){var m=d.filter((function(t){return t.voted}))||[];m.length&&(c.color="#333333",c.img="https://p0.meituan.net/scarlett/1c4d78340b1281cfda930b292474e4f9454.png",c.choice=m[0].content,c.showNum=m[0].count,c.id=m[0].id)}return t.myVote=c,t},listenKeyboardHeight:function(){var t=this;wx.onKeyboardHeightChange((function(e){if(e&&e.height!=t.lastHeight){t.lastHeight=e.height;var o=i.px2rpx(e.height);t.data.modalBottom!==o&&t.setData({modalBottom:o})}}))},onFocus:function(){this.setData({focus:!0})},onBlur:function(){this.setData({focus:!1})},handleShowMyVote:function(){var t=this,e=i.page(),o=this.data,a=o.vote,n=void 0===a?{}:a,s=o.isShowMyVote,r=e&&e.data||{},c=r.movieId,d=r.topicId,u=!s;e.stats("b_movie_mprhb0zw_mc",{movie_id:c,topic_id:d,custom:{vote_id:n.id,title:n.myVote&&n.myVote.choice||"",item_id:n.myVote&&n.myVote.id||"",status:u}}),this.setData({isShowMyVote:u}),setTimeout((function(){t.setData({focus:!0})}),0)},txtChange:function(t){var e=t.detail.value;this.refreshStatus(e),this.setData({content:e})},refreshStatus:function(t){var e=!!((t=n(t||""))&&t.length>=1);this.getWordsTip(t),this.setData({isCanSend:e})},getWordsTip:function(t){var e,o=t.length;e=o<30?"加油！再写"+(30-o)+"个字，有机会被推荐":o<120?"厉害！已写"+o+"个字":o<400?"棒极了！已写"+o+"个字":o<=500?"还可写"+(500-o)+"个字":"还可写0个字",this.setData({wordsTip:e})},sendDiscuss:function(){var t=this,e=this.data,o=e.isCanSend,n=e.content,s=e.isShowMyVote,r=i.page();if(o){var c=i.page(),d=c&&c.data||{},u=d.movieId,h=d.topicId,m=this.editData&&this.editData.id?"put":"post",f=n.replace(/(^\s*)|(\s*$)/g,""),p={movieId:u,content:f,topicId:h,ugcType:74,showVote:s};"put"===m&&(p.commentId=this.editData&&this.editData.id),a(m,p).then(function(){var e=function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function i(a,n){try{var s=e[a](n),r=s.value}catch(t){return void o(t)}if(!s.done)return Promise.resolve(r).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(r)}("next")}))}}(regeneratorRuntime.mark((function e(o){var a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.fromMarket&&("https://p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png",a=i.getPropSafely("$user.wxUserInfo.userInfo.avatarUrl",i,"https://p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png"),i.store.set("_market_topic_comment",{content:f,avatarUrl:a,marketFlag:!0})),!o.data.id){e.next=11;break}return c.toast("发布成功"),t.setData({content:"",isShowMyVote:!1,isCanSend:!1}),c.refreshMyComments&&c.refreshMyComments(),c.stats("b_movie_mwvu68ft_mc",{movie_id:u,topic_id:h}),t.closeBottomModal(),e.next=9,i.page().requestSubscribeMessage({tplKey:"topic_discuss",scene:"discuss_"+o.data.id,biz:"media",isShowGuide:!0,isShowReOpenGuide:!0,subscribeMsgCustomNav:!0}).catch((function(t){return t}));case 9:e.next=12;break;case 11:o.error?c.toast(o.error.message):c.toast("发布失败，请重试");case 12:case"end":return e.stop()}}),e,t)})));return function(t){return e.apply(this,arguments)}}()).catch((function(t){c.toast("发布失败，请重试"),i.page().handleError(t)}))}else r.toast("请先输入文字")},resetKeyboardChange:function(){wx.onKeyboardHeightChange((function(){}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/commentsub/components/discussInput/_index.js'});require("pages/commentsub/components/discussInput/_index.js");$gwx25_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_1 || [];
function gz$gwx25_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'comments']],[3,'length']])
Z([3,'my-comments'])
Z([[7],[3,'comments']])
Z([3,'index'])
Z([1,true])
Z(z[4])
Z(z[4])
Z(z[4])
Z([[7],[3,'item']])
Z([a,[3,'comment-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([[7],[3,'isComing']])
Z([[7],[3,'isLogin']])
Z(z[4])
Z(z[4])
Z(z[4])
Z([1,false])
Z([[7],[3,'topicId']])
Z([[8],'index',[[7],[3,'index']]])
Z([[7],[3,'hasMore']])
Z([[7],[3,'chooseUgcType']])
Z([[7],[3,'chooseCommentCid']])
Z([[7],[3,'commentUserId']])
Z([3,'commentBottomModal'])
Z(z[10])
Z(z[11])
Z([[7],[3,'isNeedScroll']])
Z([[7],[3,'pointIndex']])
Z(z[16])
Z([3,'内容详情'])
Z([3,'discussInputModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_1=true;
var x=['./pages/commentsub/my-discussion.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_1_1()
var hG=e_[x[0]].j
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',1,e,s,gg)
var lK=_v()
_(cI,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_mz(z,'comment',['banMarkRed',4,'banScoreShow',1,'banShowMineLogo',2,'banShowTopic',3,'comment',4,'id',5,'isComing',6,'isLogin',7,'isOverflowEllipsis',8,'isShowShareChoice',9,'isShowTotComment',10,'noborder',11,'topicId',12,'valLab',13],[],eN,tM,gg)
_(bO,xQ)
return bO
}
lK.wxXCkey=4
_2z(z,2,aL,e,s,gg,lK,'item','index','index')
var oJ=_v()
_(cI,oJ)
if(_oz(z,18,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(oH,cI)
}
var oR=_mz(z,'bottomModal',['chooseUgcType',19,'cid',1,'commentUserId',2,'id',3,'isComing',4,'isLogin',5,'isNeedScroll',6,'pointIndex',7,'tag',8,'title',9],[],e,s,gg)
_(r,oR)
var fS=_n('discussInput')
_rz(z,fS,'id',29,e,s,gg)
_(r,fS)
_ic(x[1],e_,x[0],e,s,r,gg);
oH.wxXCkey=1
oH.wxXCkey=3
hG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/my-discussion.wxml'] = [$gwx25_XC_1, './pages/commentsub/my-discussion.wxml'];else __wxAppCode__['pages/commentsub/my-discussion.wxml'] = $gwx25_XC_1( './pages/commentsub/my-discussion.wxml' );
	;__wxRoute = "pages/commentsub/my-discussion";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/my-discussion.js";define("pages/commentsub/my-discussion.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}var e=require("./scripts/topic").getMyTopics,o=require("../movie/_comment").formatComments,n=require("../movie/scripts/comment"),i=(n.approveComment,n.getComment),s=(require("./static/_constant").UGC_TYPE,getApp());s.MoviePage({data:{comments:[]},val_cid:"c_movie_9so95v61",onLoad:function(t){this.setData({topicId:t.topicId,movieId:t.movieId,topicName:t.topicName}),wx.hideShareMenu&&wx.hideShareMenu()},onShow:function(){var t=this;this.setData({offset:0},(function(){t.loadComments()})),this.selectComponent("#discussInputModal").listenKeyboardHeight()},onUnload:function(){this.selectComponent("#discussInputModal").resetKeyboardChange()},onPageScroll:function(){this.closeTip||(this.handleShareStatus("",!0),this.closeTip=!0)},loadComments:function(){var n=this,i=this.options,s=i.topicId,a=i.limit,c=void 0===a?10:a,m=i.offset,r=void 0===m?0:m,h=i.comments,d=void 0===h?[]:h;e(s,r,c).then((function(e){if(e){var i=e.data,s=void 0===i?[]:i,a=e.paging,m=a.hasMore,h=a.total,p=s.length&&s.map((function(t){return o(t)}));r>0&&(p=[].concat(t(d),t(p))),n.setData({comments:p,offset:r+c,hasMore:m,total:h})}})).catch((function(t){n.reportError(t)}))},onReachBottom:function(){this.data.hasMore&&this.loadComments()},onPullDownRefresh:function(){var t=this;this.setData({offset:0},(function(){t.loadComments()}))},openCommentModal:function(t){var e=this,o=t.cid,n=t.me,i=t.index,s=t.user,a=t.ugcType,c=t.isNeedScroll;this.setData({chooseCommentCid:o,pointIndex:n?-1:i,commentUserId:s,chooseUgcType:a,isNeedScroll:c},(function(){e.selectComponent("#commentBottomModal").handleBottomModalShow()}))},closeCommentModal:function(){this.selectComponent("#commentBottomModal").closeBottomModal()},syncApproveStatus:function(t){var e=t.id,o=t.status,n=t.newUpCount,i=this.selectComponent("#comment-"+e);i&&i.resetComment(o,n)},writeDiscuss:function(t){var e=this.data.comments,o=void 0===e?[]:e,n=t.currentTarget.dataset.id,i={};if(n){var s=o.length&&o.filter((function(t){return t.id==n}));i=s.length>0?s[0]:{}}this.selectComponent("#discussInputModal").handleModalShow(i)},getSingleComment:function(t,e){var o=this;return i(t,this.data.topicId,e).then((function(t){t.data&&t.data.id&&(o.cacheCommentContent=t.data.content)})).catch((function(t){o.handleError(t)}))},onShareAppMessage:function(t){var e=t.target&&t.target.dataset||{},o=e.type,n=void 0===o?"":o,i=e.cid,a=e.single,c=e.ugcType,m=this.data,r=m.topicName,h=m.movieId,d=m.topicId,p="comment"===n&&a?{movieId:h,topicId:d,commentId:i,ugcType:c}:{movieId:h,topicId:d},l="/pages/commentsub/topic?"+s.shareParams(p),u="pages/movie/index?redirect="+(l=encodeURIComponent(l)),f="#"+r+"#"+this.cacheCommentContent,v="comment"===n?"b_movie_djmhxoxf_mc":"b_u4f6iixo",C=11==c?"movie":74==c?"discussion":"";return this.stats(v,{movie_id:h,topic_id:d,type:C,index:"comment",custom:{type:"comment"}}),this.handleShareStatus("",!0),{title:f,path:u}},refreshMyComments:function(){var t=this;wx.pageScrollTo({scrollTop:0,duration:0,success:function(){t.setData({offset:0},(function(){t.loadComments()}))}})},getContentFromInput:function(t){this.cacheCommentContent=t.replace(/&ensp;/g," ")},deleteCallback:function(){this.refreshMyComments()},sharePreCallback:function(t){var e=t.isShow,o=t.id,n=t.ugcType;this.cacheCommentContent="",this.closeTip=!1,e&&(this.getSingleComment(o,n),this.componentApprove(o))},componentApprove:function(t){if(this.lastCommentApprove&&this.lastCommentApprove!==t){var e=this.selectComponent("#comment-"+this.lastCommentApprove);e&&e.toggleShowShareBtn("",!0)}this.lastCommentApprove=t}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/my-discussion.js'});require("pages/commentsub/my-discussion.js");$gwx25_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_2 || [];
function gz$gwx25_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'total']],[1,0]])
Z([[7],[3,'comments']])
Z([3,'index'])
Z([1,true])
Z(z[3])
Z([[7],[3,'item']])
Z([a,[3,'comment-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([[7],[3,'isComing']])
Z([[7],[3,'isLogin']])
Z(z[3])
Z([[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'comments']],[3,'length']],[1,1]]])
Z([[8],'index',[[7],[3,'index']]])
Z([[7],[3,'hasMore']])
Z([[7],[3,'chooseCommentCid']])
Z([3,'commentBottomModal'])
Z(z[7])
Z(z[8])
Z([[7],[3,'isNeedScroll']])
Z([[2,'||'],[[7],[3,'chooseTopicId']],[1,'']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_2=true;
var x=['./pages/commentsub/sub-comment.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_2_1()
var hU=e_[x[0]].j
var cW=_n('view')
var oX=_v()
_(cW,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
}
var aZ=_v()
_(cW,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'comment',['banMarkRed',3,'banShowTopic',1,'comment',2,'id',3,'isComing',4,'isLogin',5,'isOverflowEllipsis',6,'noborder',7,'valLab',8],[],b3,e2,gg)
_(o4,o6)
return o4
}
aZ.wxXCkey=4
_2z(z,1,t1,e,s,gg,aZ,'item','index','index')
var lY=_v()
_(cW,lY)
if(_oz(z,12,e,s,gg)){lY.wxVkey=1
}
var f7=_mz(z,'comment-bottom-modal',['cid',13,'id',1,'isComing',2,'isLogin',3,'isNeedScroll',4,'tag',5],[],e,s,gg)
_(cW,f7)
oX.wxXCkey=1
lY.wxXCkey=1
_(r,cW)
var oV=_v()
_(r,oV)
if(_oz(z,19,e,s,gg)){oV.wxVkey=1
var c8=_mz(z,'yoda-slider',['bind:sliderEvent',20,'id',1,'title',2],[],e,s,gg)
_(oV,c8)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oV.wxXCkey=1
oV.wxXCkey=3
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/sub-comment.wxml'] = [$gwx25_XC_2, './pages/commentsub/sub-comment.wxml'];else __wxAppCode__['pages/commentsub/sub-comment.wxml'] = $gwx25_XC_2( './pages/commentsub/sub-comment.wxml' );
	;__wxRoute = "pages/commentsub/sub-comment";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/sub-comment.js";define("pages/commentsub/sub-comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}var e=require("../../scripts/movie"),o=require("../../scripts/user-task/utils").userView,n=getApp(),i=require("../movie/_comment").formatComments;n.MoviePage({data:{tag:0,comments:[],total:0,limit:15,offset:0,hasMore:!1,theme:n.$theme,topTipShow:!1},tipShowCount:0,val_cid:"c_69ueqsx4",onLoad:function(t){this.options=t,this.setData({movieId:t.movieId,movieName:t.movieName,isComing:"true"===t.isComing}),wx.setNavigationBarTitle({title:"更多短评-"+t.movieName}),o({type:1,pageType:11,objectId:t.movieId,viewTime:0})},onShow:function(){this.showLoading(),this.setData({ci:n.getPropSafely("$location.city.id",n,0),uId:n.$user.userId||""}),this.getComments(0)},onPullDownRefresh:function(){this.getComments(0)},onReachBottom:function(){this.data.hasMore&&this.getComments()},getComments:function(o,s){var a=this;0===o&&this.setData({offset:0});var m=this.data,r=m.movieId,c=m.offset,d=m.limit,l=m.ts,u=void 0===l?0:l,h={movieId:r,level:2,userId:n.$user.userId,type:2,containSelfComment:!1,offset:c,ts:0===c?0:u,limit:d};return(0,e.commentv2_layered)(h).then((function(e){var o=e.data,n=e.paging,m=e.ts,r=o.comments,l=o.t2total,u=n.total,h=n.hasMore;wx.stopPullDownRefresh(),r=i(r),c>0&&(r=[].concat(t(a.data.comments),t(r))),a.setData({comments:r,total:u,t2total:l,offset:c+d,hasMore:h,ts:m},(function(){wx.hideLoading()})),s&&s()})).catch((function(t){a.data.comments.length?a.handleError(t):a.handleError(t,"page")}))},setIcm:function(t,o){var s=this,a={movieId:t,level:2,userId:n.$user.userId,type:2,containSelfComment:!0};(0,e.commentv2_layered)(a).then((function(t){var e=t.myComment;e&&0!==parseInt(e.movieId,10)&&0!==parseInt(e.userId,10)&&(e=i(e)),s.setData({myComment:e}),o&&o(e)}))},showLoading:function(){wx.showLoading({title:"数据加载中",mask:!0})},openCommentModal:function(t){var e=this,o=t.cid,n=t.me,i=t.index,s=t.user,a=t.ugcType,m=t.topicId,r=t.isNeedScroll;this.setData({chooseCommentCid:o,pointIndex:n?-1:i,commentUserId:s,chooseUgcType:a,chooseTopicId:m,isNeedScroll:r},(function(){e.selectComponent("#commentBottomModal").handleBottomModalShow()}))},closeCommentModal:function(){this.selectComponent("#commentBottomModal").closeBottomModal()},syncApproveStatus:function(t){var e=t.id,o=t.status,n=t.newUpCount,i=this.selectComponent("#comment-"+e);i&&i.resetComment(o,n)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/sub-comment.js'});require("pages/commentsub/sub-comment.js");$gwx25_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_3 || [];
function gz$gwx25_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDialog']])
Z([3,'hideDialog'])
Z([3,'doNothing'])
Z([3,'backdrop'])
Z([3,'nullFuncButBindStats'])
Z([3,'reviewShare'])
Z([[2,'!'],[[7],[3,'isWxVideoSence']]])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_3=true;
var x=['./pages/commentsub/sub-package/components/likeShare/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_3_1()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var oBB=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,6,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
_(cAB,oBB)
_(o0,cAB)
}
var aDB=_n('slot')
_(r,aDB)
o0.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/sub-package/components/likeShare/_index.wxml'] = [$gwx25_XC_3, './pages/commentsub/sub-package/components/likeShare/_index.wxml'];else __wxAppCode__['pages/commentsub/sub-package/components/likeShare/_index.wxml'] = $gwx25_XC_3( './pages/commentsub/sub-package/components/likeShare/_index.wxml' );
	;__wxRoute = "pages/commentsub/sub-package/components/likeShare/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/sub-package/components/likeShare/_index.js";define("pages/commentsub/sub-package/components/likeShare/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../scripts/draw-img"),a=(e=t)&&e.__esModule?e:{default:e},i=require("./_rgbUtils"),o=getApp(),r=o.require("scripts/movie"),n=r.userMarkedMovieCount,s=r.markedCountType,d=o.require("scripts/wxacode-unlimit").getWxcode,l="shareImageCanvas";o.MovieComponent({properties:{movieData:{type:Object,value:{},observer:"movieDataChange"},fromPage:String,noCustomNavigation:{type:Boolean,value:!1},showWishAnimation:{type:Boolean,value:!1},wishStatusImg:{type:String,optionalTypes:[null],value:""},wishStatusContent:{type:String,optionalTypes:[null],value:""}},data:{isWxVideoSence:"1175"===o.scene||"1177"===o.scene},attached:function(){},methods:{movieDataChange:function(e){var t=this;return e&&e.img&&!this.colorPromise?(this.colorPromise=new Promise((function(a,r){var n=e.img;n=(n=o.img(n,44,60)).replace(/^(http:\/\/)/g,"https://");var s=(new Date).getTime(),d=setTimeout((function(){r({imgUrl:n,err:{errMsg:"get image colors timeout"},downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})}),15e3);wx.getImageInfo({src:n,success:function(h){i.utils.colors(h.path,l,{success:function(e){clearTimeout(d),t.colorObj=e,a()},fail:function(a){t.colorPromise=void 0,clearTimeout(d),r({imgUrl:n,err:a,downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})},width:44,height:60})},fail:function(a){t.colorPromise=void 0,clearTimeout(d),r({imgUrl:n,err:a,downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})}})})),this.colorPromise):this.colorPromise},saveImage:function(){var e=this;wx.showLoading({title:"正在保存图片...",mask:!0}),wx.authorize({scope:"scope.writePhotosAlbum",success:function(){o.saveImageToPhotosAlbum({filePath:e.data.shareImageUrl,reportParams:{shareType:4,movieId:e.movieData.id},success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！"),e.stats("cinema"===e.data.fromPage?"b_movie_j4njihbw_mc":"b_movie_ug6t91ih_mc")},fail:function(e){wx.hideLoading()}})},fail:function(t){e.triggerEvent("showsetting"),wx.hideLoading()}})},drawWhiteBG:function(e){e.beginPath(),e.setGlobalAlpha(1),e.arc(56,56,12,1*Math.PI,1.5*Math.PI),e.arc(694,56,12,1.5*Math.PI,0),e.arc(706,236,6,1.5*Math.PI,.5*Math.PI,!0),e.arc(694,1310,12,0,.5*Math.PI),e.arc(56,1310,12,.5*Math.PI,1*Math.PI),e.arc(44,236,6,.5*Math.PI,1.5*Math.PI,!0),e.lineTo(44,56),e.setFillStyle("white"),e.closePath(),e.fill(),e.draw(!0)},drawOthers:function(){var e=this;return new Promise((function(t,a){var r=e.imgCreater.ctx,l=r.createLinearGradient(0,0,0,1588);l.addColorStop(0,i.utils.rgbToHex(e.colorObj.dominant)),l.addColorStop(1,"#2C2C2C"),r.setFillStyle(l),r.fillRect(0,0,750,1588),r.draw(!0),e.drawWhiteBG(r);var h=o.$user.avatarUrl||o.getPropSafely("wxUserInfo.userInfo.avatarUrl",o.$user),c=o.$user.nickName||o.getPropSafely("wxUserInfo.userInfo.nickName",o.$user),g=e.movieData.levelpathBlack,m=e.movieData.nm;c=c.length>18?c.substring(0,18)+"...":c,m=m.length>18?m.substring(0,18)+"...":m,r.setFontSize(30);var u=r.measureText("《"+m+"》").width,x=r.measureText(c).width;c.length>13&&(c=c.length>13?c.substring(0,13)+"...":c,x=r.measureText(c).width-20);var f=(750-u)/2-94-5;f>0&&(r.setLineWidth(2),r.setLineDash([10,10],0),r.setStrokeStyle("#EDEDED"),r.moveTo(94,236),r.lineTo(94+f,236),r.moveTo(656-f,236),r.lineTo(656,236),r.stroke(),r.draw(!0),r.setLineDash([0,0],0));var v=[{drawType:"image",x:80,y:414,zIndex:4,height:872,width:590,url:o.img(e.movieData.img,590,872)},{drawType:"image",x:136,y:136,zIndex:4,height:84,width:84,url:h,avatar:!0,radius:42},{drawType:"rect",x:194,y:1362,height:146,width:366,lineWidth:1,radius:8,borderColor:"rgba(255, 255, 255, 0.2)",backgroundColor:"rgba(255, 255, 255, 0.2)"},{drawType:"text",color:"#555555",zIndex:4,fontSize:28,textAlign:"left",text:c,x:198,y:96},{drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:"《"+m+"》",x:375,y:217},{drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:"《"+m+"》",x:374.5,y:216.5},{drawType:"image",x:294,y:332,zIndex:4,height:52,width:162,url:"https://p0.meituan.net/scarlett/f692b11d4973fdc7036e5a6596a97d655209.png"},{drawType:"text",color:"rgba(255, 255, 255, 0.7)",zIndex:4,fontSize:18,textAlign:"center",text:"美团、大众点评和微信的一站式影视信息由猫眼提供",x:375,y:1554},{drawType:"text",color:"#FFFFFF",zIndex:4,fontSize:22,textAlign:"left",text:"猫眼想看分享",x:352,y:1401},{drawType:"text",color:"#FFFFFF",zIndex:4,fontSize:22,textAlign:"left",text:"微信扫码查看更多",x:352,y:1447}];if(e&&e.__data__&&e.__data__.wishStatusImg&&e.__data__.wishStatusContent){var w="string"==typeof e.__data__.wishStatusContent?e.__data__.wishStatusContent.length:0;w&&e.drawWishStatus({x:644-20*w,y:44,width:62+20*w,height:44,topRightRadius:12,bottomLeftRadius:12},v)}if(g&&v.push({drawType:"image",x:200+x,y:92,height:34,width:70,url:g}),e.movieData.sc){var p="cinema"===e.data.fromPage?e.movieData.scDesc:e.movieData.snum+"人评";p=p||"尚无评论";var y=e.movieData.sc;y=Number(y).toFixed(1);var I="猫眼点映评分"===e.movieData.scoreLabel?"点映评分：":"猫眼评分：";v=v.concat([{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:I,x:210,y:275},{drawType:"text",color:"#FE9E00",zIndex:4,fontSize:26,textAlign:"center",text:""+(y||"暂无"),x:362,y:275},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:"("+p+")",x:394,y:275},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:I,x:209.5,y:274.5},{drawType:"text",color:"#FE9E00",zIndex:4,fontSize:26,textAlign:"center",text:""+(y||"暂无"),x:361.5,y:274.5},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:"("+p+")",x:393.5,y:274.5}])}else v.push({drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:""+(e.movieData.pubDesc||e.movieData.publish||""),x:375,y:276});e.imgCreater.setExtraData(v);var _=[d({pageurl:"cinema"===e.data.fromPage?"/pages/cinemasub/movie":"/pages/movie/movie",scene:{movieId:e.movieData.id,lstype:"qr"},width:130}),n(e.movieData.id,s.wantToSee).catch((function(t){return e.reportError(t)}))];Promise.all(_).then((function(i){var r=o.getPropSafely("data.markedCount",i[1],0),n=o.getPropSafely("data.content",i[1],"").replace(/{}/,""+r);e.imgCreater.setExtraData([{drawType:"image",x:202,y:1370,zIndex:4,height:130,width:130,url:i[0]},{drawType:"text",color:"#999999",zIndex:4,fontSize:24,textAlign:"left",text:n,x:198,y:140}]),e.imgCreater.draw().then((function(){t()})).catch(a)})).catch((function(e){a(e)}))}))},drawWishStatus:function(e,t){var a=e.x,i=void 0===a?564:a,o=e.y,r=void 0===o?44:o,n=e.width,s=void 0===n?142:n,d=e.height,l=void 0===d?44:d,h=e.radius,c=void 0===h?0:h,g=e.topRightRadius,m=void 0===g?12:g,u=e.bottomLeftRadius,x=void 0===u?12:u,f=e.bottomRightRadius,v=void 0===f?0:f,w=e.topLeftRadius,p=void 0===w?0:w,y=this.imgCreater.ctx;y.save();var I=y.createLinearGradient(i,r,i+s,r+l);I.addColorStop(0,"#6693D8"),I.addColorStop(1,"#8071C2"),y.setFillStyle(I),y.beginPath(),y.moveTo(i+c,r),c||m?y.lineTo(i+s-(c||m),r):y.lineTo(i+s,r),(c||m)&&y.arc(i+s-(c||m),r+(c||m),c||m,1.5*Math.PI,2*Math.PI,!1),c||v?y.lineTo(i+s,r+l-(c||v)):y.lineTo(i+s,r+l),(c||v)&&y.arc(i+s-(c||v),r+l-(c||v),c||v,0,.5*Math.PI,!1),c||x?y.lineTo(i+(c||x),r+l):y.lineTo(i,r+l),(c||x)&&y.arc(i+(c||x),r+l-(c||x),c||x,.5*Math.PI,Math.PI,!1),c||p?y.lineTo(i,r+(c||p)):y.lineTo(i,r),(c||p)&&y.arc(i+(c||p),r+(c||p),c||p,Math.PI,1.5*Math.PI,!1),y.closePath(),y.clip(),y.fillRect(i,r,s,l),y.draw(!0),y.restore(),t.push({drawType:"image",x:i+14,y:r+7,zIndex:4,height:32,width:32,url:this.__data__.wishStatusImg},{drawType:"text",x:i+50,y:r+11,color:"rgba(255,255,255,0.90)",fontweight:600,zIndex:4,fontSize:20,textAlign:"left",text:this.__data__.wishStatusContent})},showLoading:function(){this.createImageError?this.toast("生成图片出错，请稍后重试！"):this.data.shareImageUrl||wx.showLoading({mask:!0,title:"正在生成图片"})},hideDialog:function(e){var t=this;e?this.setData({hideAnimation:!1,showDialog:!1}):this.setData({hideAnimation:!0},(function(){setTimeout((function(){t.setData({showDialog:!1},(function(){t.setData({hideAnimation:!1})}))}),300)}))},showDialog:function(e){var t=this,i=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(this.movieData=e,!this.data.shareImageUrl||this&&this.__data__&&this.__data__.wishStatusImg){var r=function(){if(!t.imgCreater){var e={useBgImage:!1,timeout:2e4,canvasId:l,fileType:"jpg",destHeight:1588,destWidth:750,imgArr:[]};t.imgCreater=new a.default(t,e)}setTimeout((function(){t.drawOthers().then((function(){return t.imgCreater.draw()})).then((function(e){t.setData({showDialog:!0,shareImageUrl:e},(function(){var a="cinema"===t.data.fromPage?"b_movie_fjtcqq4u_mv":"b_movie_wsldwa14_mv";t.stats("view",a),t.triggerEvent("setimage",{url:e}),wx.hideLoading()}))})).catch((function(e){o.owl.error.pushError({sec_category:"like share load main image error",content:e,level:"error",category:"jsError",contextData:{}},!1),wx.hideLoading()}))}),200)};this.colorObj?r():this.movieDataChange(this.movieData)?this.movieDataChange(this.movieData).then((function(){r()})).catch((function(a){o.owl.error.pushError({sec_category:"like share load color image error",content:a,level:"error",category:"jsError",contextData:{}},!1),(a=a.err||a)&&a.errMsg&&a.errMsg.indexOf("fail canvas is empty")>=0&&i?t.showDialog(e,!1):t.createImageError=a})):this.createImageError={errMsg:"this.colorPromise is undefined"}}else{this.setData({showDialog:!0});var n="cinema"===this.data.fromPage?"b_movie_fjtcqq4u_mv":"b_movie_wsldwa14_mv";this.stats("view",n)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/commentsub/sub-package/components/likeShare/_index.js'});require("pages/commentsub/sub-package/components/likeShare/_index.js");$gwx25_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_4 || [];
function gz$gwx25_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pageTap'])
Z([3,'topic'])
Z([a,[3,'border-left-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']],[3,';border-bottom-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']]])
Z([3,'customNavigtaion'])
Z([[6],[[7],[3,'navigation']],[3,'navigationBgColor']])
Z([[6],[[7],[3,'navigation']],[3,'navigationText']])
Z([a,[3,'color: '],z[2][2],[3,';']])
Z([3,'bar-top'])
Z([[7],[3,'bgAnimation']])
Z([3,'bgcard'])
Z([a,[3,'background-image: linear-gradient('],[[7],[3,'bgColor']],[3,', '],[[7],[3,'bgColor']],[3,'D9)']])
Z([3,'content'])
Z([[6],[[7],[3,'topicInfo']],[3,'topicName']])
Z([[2,'!'],[[6],[[7],[3,'topicInfo']],[3,'topicId']]])
Z([[6],[[7],[3,'topicInfo']],[3,'viewcount']])
Z(z[13])
Z([[7],[3,'cardMessage']])
Z([[2,'?:'],[[7],[3,'isOverTwoLines']],[1,'toggleIntroductionShowAll'],[1,'']])
Z([3,'message'])
Z([a,[3,'height: '],[[7],[3,'introductionHeight']],[3,'rpx']])
Z([[2,'&&'],[[7],[3,'isOverTwoLines']],[[2,'!'],[[7],[3,'isMessageSwitchOn']]]])
Z(z[13])
Z([[2,'&&'],[[7],[3,'isOverTwoLines']],[[7],[3,'isMessageSwitchOn']]])
Z([[2,'&&'],[[6],[[7],[3,'topicInfo']],[3,'vote']],[[2,'==='],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'type']],[1,1]]])
Z([3,'vote-pk'])
Z([[6],[[6],[[7],[3,'topicInfo']],[3,'voteSubscribeStatus']],[3,'expired']])
Z([3,'pk-message'])
Z([[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'participation']])
Z(z[27])
Z([[2,'!'],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'voteDone']]])
Z([3,'pk-done'])
Z([a,[3,'visibility: '],[[2,'?:'],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'voteDone']],[1,'initial'],[1,'hidden']],[3,';position: '],[[2,'?:'],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'voteDone']],[1,'relative'],[1,'absolute']]])
Z([3,'handleVoteDone'])
Z([3,'done-item done-red'])
Z([[6],[[6],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'maoyanVoteOptionVOS']],[1,0]],[3,'voted']])
Z(z[32])
Z([3,'done-item done-blue'])
Z([[6],[[6],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'maoyanVoteOptionVOS']],[1,1]],[3,'voted']])
Z([[2,'&&'],[[6],[[7],[3,'topicInfo']],[3,'vote']],[[2,'==='],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'type']],[1,2]]])
Z([3,'vote-multi'])
Z(z[25])
Z([3,'multi-message'])
Z(z[27])
Z(z[27])
Z([[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'maoyanVoteOptionVOS']])
Z([3,'index'])
Z([3,'handleVote'])
Z([3,'choice-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[6],[[7],[3,'item']],[3,'voted']])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'topicInfo']],[3,'vote']],[3,'maoyanVoteOptionVOS']],[3,'length']],[1,4]])
Z(z[13])
Z(z[44])
Z(z[13])
Z([3,'movieCard'])
Z([[7],[3,'movieId']])
Z([[7],[3,'topicId']])
Z([[6],[[7],[3,'myComment']],[3,'id']])
Z([3,'my-discuss-view scroll-view-stats'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'myTopicsTotal']],[1,1]],[1,'onTapNavi'],[1,'']])
Z([3,'my-discuss'])
Z([a,[3,'/pages/commentsub/my-discussion?movieId\x3d'],z[56],[3,'\x26topicId\x3d'],z[57],[3,'\x26topicName\x3d'],z[12]])
Z([3,'b_movie_uequrlmv_mc'])
Z([[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'topic_id',[[7],[3,'topicId']]]])
Z([3,'b_movie_uequrlmv_mv'])
Z([[2,'>'],[[7],[3,'myTopicsTotal']],[1,1]])
Z([1,true])
Z(z[67])
Z(z[67])
Z(z[67])
Z([[7],[3,'myComment']])
Z([a,[3,'comment-'],z[58]])
Z([[7],[3,'isComing']])
Z([[7],[3,'isLogin']])
Z(z[67])
Z(z[67])
Z(z[67])
Z(z[67])
Z(z[57])
Z([[9],[[8],'index',[1,0]],[[8],'status',[1,1]]])
Z([3,'container'])
Z([[2,'||'],[[6],[[7],[3,'hotComments']],[3,'length']],[[6],[[7],[3,'comments']],[3,'length']]])
Z([[7],[3,'total']])
Z(z[82])
Z([3,'comment-view'])
Z([3,'comment'])
Z([[7],[3,'hotComments']])
Z(z[45])
Z([[6],[[7],[3,'hotComments']],[3,'length']])
Z(z[67])
Z(z[67])
Z(z[67])
Z([[7],[3,'comment']])
Z([a,z[72][1],[[6],[[7],[3,'comment']],[3,'id']]])
Z(z[73])
Z(z[74])
Z(z[67])
Z(z[67])
Z(z[67])
Z(z[67])
Z(z[57])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'status',[1,1]]])
Z(z[86])
Z([[7],[3,'comments']])
Z(z[45])
Z([[6],[[7],[3,'comments']],[3,'length']])
Z(z[67])
Z(z[67])
Z(z[67])
Z(z[93])
Z([a,z[72][1],z[94][2]])
Z(z[73])
Z(z[74])
Z(z[67])
Z(z[67])
Z(z[67])
Z(z[67])
Z(z[57])
Z(z[102])
Z([[7],[3,'hasMore']])
Z([[7],[3,'chooseUgcType']])
Z([[7],[3,'chooseCommentCid']])
Z([[7],[3,'commentUserId']])
Z([3,'commentBottomModal'])
Z(z[73])
Z(z[74])
Z([[7],[3,'isNeedScroll']])
Z([[7],[3,'pointIndex']])
Z(z[57])
Z([3,'内容详情'])
Z([[7],[3,'fromMarket']])
Z([3,'discussInputModal'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'external-pop-slider'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_4=true;
var x=['./pages/commentsub/topic.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_4_1()
var eFB=e_[x[0]].j
var oHB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xIB=_mz(z,'customnavigation',['showBackImage',-1,'backImageStyle',2,'id',1,'navBgColor',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(oHB,xIB)
var oJB=_n('view')
_rz(z,oJB,'class',7,e,s,gg)
var cLB=_mz(z,'view',['animation',8,'class',1,'style',2],[],e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',11,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,12,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,13,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,14,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(aRB,oVB)
if(_oz(z,15,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(aRB,xWB)
if(_oz(z,16,e,s,gg)){xWB.wxVkey=1
var cZB=_mz(z,'view',['catchtap',17,'class',1,'style',2],[],e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,20,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
_(xWB,cZB)
}
var oXB=_v()
_(aRB,oXB)
if(_oz(z,21,e,s,gg)){oXB.wxVkey=1
}
var fYB=_v()
_(aRB,fYB)
if(_oz(z,22,e,s,gg)){fYB.wxVkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
oVB.wxXCkey=1
xWB.wxXCkey=1
oXB.wxXCkey=1
fYB.wxXCkey=1
_(cLB,aRB)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,23,e,s,gg)){hMB.wxVkey=1
var o2B=_n('view')
_rz(z,o2B,'class',24,e,s,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,25,e,s,gg)){c3B.wxVkey=1
}
var l5B=_n('view')
_rz(z,l5B,'class',26,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,27,e,s,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,28,e,s,gg)){t7B.wxVkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
_(o2B,l5B)
var o4B=_v()
_(o2B,o4B)
if(_oz(z,29,e,s,gg)){o4B.wxVkey=1
}
var e8B=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var b9B=_mz(z,'view',['catchtap',32,'class',1],[],e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,34,e,s,gg)){o0B.wxVkey=1
}
o0B.wxXCkey=1
_(e8B,b9B)
var xAC=_mz(z,'view',['catchtap',35,'class',1],[],e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,37,e,s,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
_(e8B,xAC)
_(o2B,e8B)
c3B.wxXCkey=1
o4B.wxXCkey=1
_(hMB,o2B)
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,38,e,s,gg)){oNB.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',39,e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,40,e,s,gg)){cDC.wxVkey=1
}
var oFC=_n('view')
_rz(z,oFC,'class',41,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,42,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,43,e,s,gg)){oHC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
_(fCC,oFC)
var lIC=_v()
_(fCC,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_mz(z,'view',['catchtap',46,'class',1,'data-optionid',2,'data-title',3],[],eLC,tKC,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,50,eLC,tKC,gg)){oPC.wxVkey=1
}
oPC.wxXCkey=1
_(bMC,xOC)
return bMC
}
lIC.wxXCkey=2
_2z(z,44,aJC,e,s,gg,lIC,'item','index','index')
var hEC=_v()
_(fCC,hEC)
if(_oz(z,51,e,s,gg)){hEC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
_(oNB,fCC)
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,52,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(cLB,oPB)
if(_oz(z,53,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cLB,lQB)
if(_oz(z,54,e,s,gg)){lQB.wxVkey=1
}
var fQC=_mz(z,'movie-card',['isLogin',-1,'id',55,'movieId',1,'topicId',2],[],e,s,gg)
_(cLB,fQC)
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(oJB,cLB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,58,e,s,gg)){fKB.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'class',59,e,s,gg)
var hSC=_mz(z,'view',['bindtap',60,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,66,e,s,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
_(cRC,hSC)
var cUC=_mz(z,'comment',['banMarkRed',67,'banScoreShow',1,'banShowMineLogo',2,'banShowTopic',3,'comment',4,'id',5,'isComing',6,'isLogin',7,'isOverflowEllipsis',8,'isShowShareChoice',9,'isShowTotComment',10,'noborder',11,'topicId',12,'valLab',13],[],e,s,gg)
_(cRC,cUC)
_(fKB,cRC)
}
fKB.wxXCkey=1
fKB.wxXCkey=3
_(oHB,oJB)
var oVC=_n('view')
_rz(z,oVC,'class',81,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,82,e,s,gg)){lWC.wxVkey=1
var eZC=_v()
_(lWC,eZC)
if(_oz(z,83,e,s,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,84,e,s,gg)){aXC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',85,e,s,gg)
var o2C=_v()
_(b1C,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_v()
_(c6C,o8C)
if(_oz(z,89,f5C,o4C,gg)){o8C.wxVkey=1
var c9C=_mz(z,'comment',['banScoreShow',90,'banShowMineLogo',1,'banShowTopic',2,'comment',3,'id',4,'isComing',5,'isLogin',6,'isOverflowEllipsis',7,'isShowShareChoice',8,'isShowTotComment',9,'noborder',10,'topicId',11,'valLab',12],[],f5C,o4C,gg)
_(o8C,c9C)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
return c6C
}
o2C.wxXCkey=4
_2z(z,87,x3C,e,s,gg,o2C,'comment','index','index')
var o0C=_v()
_(b1C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_v()
_(eDD,oFD)
if(_oz(z,106,tCD,aBD,gg)){oFD.wxVkey=1
var xGD=_mz(z,'comment',['banScoreShow',107,'banShowMineLogo',1,'banShowTopic',2,'comment',3,'id',4,'isComing',5,'isLogin',6,'isOverflowEllipsis',7,'isShowShareChoice',8,'isShowTotComment',9,'noborder',10,'topicId',11,'valLab',12],[],tCD,aBD,gg)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
return eDD
}
o0C.wxXCkey=4
_2z(z,104,lAD,e,s,gg,o0C,'comment','index','index')
_(aXC,b1C)
}
else{aXC.wxVkey=2
}
var tYC=_v()
_(oVC,tYC)
if(_oz(z,120,e,s,gg)){tYC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
_(oHB,oVC)
_(r,oHB)
var oHD=_mz(z,'bottomModal',['chooseUgcType',121,'cid',1,'commentUserId',2,'id',3,'isComing',4,'isLogin',5,'isNeedScroll',6,'pointIndex',7,'tag',8,'title',9],[],e,s,gg)
_(r,oHD)
var fID=_mz(z,'discussInput',['fromMarket',131,'id',1],[],e,s,gg)
_(r,fID)
var bGB=_v()
_(r,bGB)
if(_oz(z,133,e,s,gg)){bGB.wxVkey=1
var cJD=_mz(z,'yoda-slider',['bind:sliderEvent',134,'externalPopSlider',1,'id',2,'title',3],[],e,s,gg)
_(bGB,cJD)
}
_ic(x[1],e_,x[0],e,s,r,gg);
bGB.wxXCkey=1
bGB.wxXCkey=3
eFB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/topic.wxml'] = [$gwx25_XC_4, './pages/commentsub/topic.wxml'];else __wxAppCode__['pages/commentsub/topic.wxml'] = $gwx25_XC_4( './pages/commentsub/topic.wxml' );
	;__wxRoute = "pages/commentsub/topic";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/topic.js";define("pages/commentsub/topic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}function e(t,e,o){return e in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function o(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function i(n,a){try{var s=e[n](a),r=s.value}catch(t){return void o(t)}if(!s.done)return Promise.resolve(r).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(r)}("next")}))}}var i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},n=getApp(),a=require("../../scripts/movie"),s=a.topic_layered,r=a.topic_batch,c=require("../movie/scripts/comment"),d=c.formatTopicMarkRed,m=c.numberFormat,u=c.getComment,h=c.voteFormat,p=c.formatVoteTime,v=require("../movie/_comment").formatComments,l=require("./scripts/topic"),f=l.getMyTopics,g=l.topicVote,I=l.topicDetailInfo,C=l.voteSubscribeStatus,b=l.voteSubscribe,w=require("../../scripts/utils").getConfigFromMcc,y=52,S=104,x=46,T=138,M=2000125,_=2000126;n.MoviePage({val_cid:"c_movie_0rjhutnl",data:{navigation:{navigationText:"话题详情",navigationTextStyle:"#fff",navigationBgColor:"#000"},cardMessagePre:"",cardMessage:"",isOverTwoLines:!1,isMessageSwitchOn:!1,activeTab:"hot",bgColor:"#fff",avatar:"https://p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png",topicInfo:{},isShowAllChoice:!1,chooseUgcType:"",myComment:{},chooseCommentCid:0,pointIndex:0,commentUserId:0,movieId:0,topicId:"",fromMarket:!1},onLoad:function(t){var e=this,o=t.movieId,i=t.topicId,n=t.commentId,a=void 0===n?"":n,s=t.ugcType,r=t.noCount,c=void 0===r?"":r,d=t.locationId,m=void 0===d?"":d,u=t.voteData,h=t.fromMarket;this.getStatusBarHeight(),this.setData({movieId:o,topicId:i,commentId:a,noCount:c,locationId:m,voteData:u?JSON.parse(u):{}},(function(){e.getTopicDetail(),a&&Number(a)&&e.setData({chooseCommentCid:a,chooseUgcType:s},(function(){e.selectComponent("#commentBottomModal").handleBottomModalShow()}))})),this.fromMarket=h,wx.showShareMenu&&wx.showShareMenu()},onShow:function(){this.getMyTopicsList(),this.getCommentsList(0),this.selectComponent("#discussInputModal").listenKeyboardHeight()},onUnload:function(){this.voteTimer&&clearInterval(this.voteTimer),this.selectComponent("#discussInputModal").resetKeyboardChange()},scrollToComment:function(t){var e=this.data.switchBarFixedTop;wx.createSelectorQuery().in(this).selectAll(".hottest").boundingClientRect((function(o){var i=o&&o.length&&o.filter((function(e){return e.dataset.cid==t}));if(i&&i.length){var a=i[0].top-n.rpx2px(64)-n.rpx2px(e);wx.pageScrollTo({scrollTop:a,duration:300})}})).exec()},getStatusBarHeight:function(){var t=n.systemInfoSync(),e=t.windowWidth/750;this.setData({switchBarFixedTop:t.statusBarHeight/e+86})},getVoteSubscribeStatus:function(t){var e=this;C(t).then((function(t){if(t.success){var o=t.data.subscribeStatus;e.setData({subscribeStatus:o})}else t.error&&e.toast(t.error.message)})).catch((function(t){e.handleError(t)}))},getMyTopicsList:function(t){var e=this;return o(regeneratorRuntime.mark((function o(){var i,n;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(i=e.data.topicId,n=!1,!t){o.next=6;break}return o.next=5,w("movie.topic.shareAnimation.switch");case 5:n=o.sent;case 6:f(i).then((function(o){if(o){var i=o.data,a=o.paging,s=i.length&&i.filter((function(t){return t.content.length}))||[],r=s.length&&v(s[0]);r&&n&&t&&(r.showShareAnimation=!0),e.data.myComment.id?(e.data.myComment.showShareAnimation=!1,e.setData({myComment:e.data.myComment},(function(){e.setData({myComment:r,myTopicsTotal:a.total})}))):e.setData({myComment:r,myTopicsTotal:a.total},(function(){e.renderMineDone=!0,e.checkAndLocate()}))}})).catch((function(t){e.reportError(t)}));case 7:case"end":return o.stop()}}),o,e)})))()},refreshComments:function(){this.setData({ts:0,offset:0}),this.getCommentsList(0)},scrollToBar:function(){var t=this,e=this.data.myComment,o=(void 0===e?{}:e).id?0:n.rpx2px(108);this.barSelector||(this.barSelector=wx.createSelectorQuery().in(this)),this.barSelector.select(".bar-top").boundingClientRect((function(e){var i=e?e.height+o:0;t.pageScroll>i&&wx.pageScrollTo({scrollTop:i,duration:0})})).exec()},onPageScroll:function(t){var e=t.scrollTop,o=this.data,n=o.topicInfo,a=o.navigation,s="话题详情",r=o.bgColor,c="#ffffff";this.scrollOverNav=!1,e>=44&&(s=n.topicName&&n.topicName.length>8?"#"+n.topicName.slice(0,8)+"…":"#"+n.topicName,r="#ffffff",c="#000000",this.scrollOverNav=!0),a.navigationText===s&&a.navigationBgColor===r||(this.setData({navigation:i({},a,{navigationText:s,navigationTextStyle:c,navigationBgColor:r})}),wx.setNavigationBarColor({frontColor:c,backgroundColor:r})),this.pageScroll=e,this.componentApprove()},getTopicDetail:function(){var t=this,e=this.data,o=e.movieId,a=e.topicId,s=e.voteData;n.request().get("/review/topic/topic.json").header({token:n.$user.token}).query({topicId:a,movieId:o}).host("api").end().then((function(e){var a=n.getPropSafely("data.topicId",e.body,"");if(a){var r=e.body.data,c=void 0===r?{}:r,d=c.vote,u=void 0===d?{}:d,p=u||{},v=p.residueTime,l=p.id,f=p.voted,g=p.maoyanVoteOptionVOS,I=void 0===g?[]:g,C=(c.voteSubscribeStatus||{}).expired;if(v>0&&!C&&t.freshVoteTime(v),l&&t.data.isLogin&&t.getVoteSubscribeStatus(l),l){var b="";if(f){var w=I.length&&I.filter((function(t){return t.voted}));b=w&&w.length?w[0].content:""}t.stats("view","b_movie_dqzviyvv_mv",{movie_id:o,topic_id:a,custom:{title:b,vote_id:l}})}var y=u.id?19:42;t.setData({topicInfo:i({},c,{moviePhoto:n.img(c.moviePhoto),viewcount:m(c.viewcount),vote:h(u)}),cardMessage:c.content.slice(0,y),cardMessagePre:c.content,isShowAllChoice:!1},(function(){t.viewReport(),t.introductionInitRender(),s&&s.optionid&&t.handleVote(),t.renderTopicDone=!0,t.checkAndLocate()}))}else n.goto("/pages/movie/movie?movieId="+o,!0)})).catch((function(e){t.reportError(e),n.goto("/pages/movie/movie?movieId="+o,!0)}))},getBgColor:function(t){var o=t.bgColor,i=t.poster;i=n.img(i);var a=this.scrollOverNav?"#ffffff":o;this.setData(e({bgColor:o,poster:i},"navigation.navigationBgColor",a))},getCommentsList:function(e){var o=this,i=this.data,a=i.offset,r=void 0===a?e:a,c=i.limit,d=void 0===c?10:c,m=i.ts,u=void 0===m?0:m,h=this.options,p=h.movieId,l=h.topicId;s({movieId:p,userId:n.$user.userId,topicId:l,ts:0===r?0:u,offset:r,limit:d,truncatedText:!0}).then((function(e){var i=e.data,n=i.hotComments,a=void 0===n?[]:n,s=i.newComments,r=void 0===s?[]:s,c=i.hotIds,d=void 0===c?[]:c,m=e.paging,u=m.hasMore,h=m.offset,p=m.limit,l=m.total,f=e.ts;r=v(r),a=v(a),o.hotIds=d,h>0&&(r=[].concat(t(o.data.comments),t(r))),o.setData({comments:o.commentMarkRed(r)||[],hotComments:o.commentMarkRed(a)||[],offset:h+p,ts:f,limit:p,hasMore:u,total:l},(function(){o.viewReport(),o.renderCommentsDone=!0,o.checkAndLocate()}))})).catch((function(t){o.data&&o.data.comments&&o.data.comments.length?o.handleError(t):o.handleError(t,"page")}))},onReachBottom:function(){var t=this.data.activeTab;this.data.hasMore&&("hot"===t?this.getCommentsBatch():this.getCommentsList())},getCommentsBatch:function(){var e=this,o=this.data,i=o.offset,n=o.limit,a=o.hotComments,s=o.topicId;this.hotIds&&this.hotIds.length>=i+n?r({idJson:this.hotIds.slice(i,i+n),topic:s,truncatedText:!0}).then((function(o){var s=v(o.data),r=[].concat(t(a),t(s));e.setData({hotComments:e.commentMarkRed(r)||[],offset:i+n,hasMore:!!(e.hotIds.length>i+n)})})).catch((function(t){e.reportError(t)})):this.setData({hasMore:!1})},onPullDownRefresh:function(){var t=this;this.getTopicDetail(),this.getMyTopicsList(),this.setData({ts:0,offset:0},(function(){t.getCommentsList(0)}))},commentMarkRed:function(t){if(t)return Array.isArray(t)?t.length?t.map((function(t){return Array.isArray(t.content)?t:i({},t,{content:d(t.content,t.topic&&t.topic.keyWords||[])})})):[]:(Array.isArray(t.content)||(t.content=d(t.content,t.topic&&t.topic.keyWords||[])),t)},introductionInitRender:function(){var t=this,e=this.data.topicInfo,o=e.content,i=e.vote,a=void 0===i?{}:i,s=this.data,r=s.movieId,c=s.topicId,d=wx.createSelectorQuery().in(this),m=!(!a||!a.id),u={oneLine:{height:y,line:1},twoLine:{height:S,line:2}},h=m?u.oneLine:u.twoLine;d.select(".beyond").boundingClientRect((function(e){var i=e.height,a=n.systemInfoSync().windowWidth,s=i*(750/a);if(t.cardMessageHeight=s,s>h.height){var d=n.rpx2px(30),m=1==h.line?180:230,u=a*h.line-n.rpx2px(m),p=Math.round(u/d);t.setData({isOverTwoLines:!0,cardMessage:o.slice(0,p)+"…",introductionHeight:h.height}),t.formatCardMessage=o.slice(0,p)+"…",t.stats("view","b_movie_04fcuj4b_mv",{movie_id:r,topic_id:c})}else t.setData({cardMessage:o,introductionHeight:s})})).exec()},toggleIntroductionShowAll:function(){var t=this.data,e=t.isMessageSwitchOn,o=t.cardMessagePre,i=t.movieId,a=t.topicId,s=t.topicInfo,r=!(!s.vote||!s.vote.id)?y:S,c=e?n.rpx2px(r):n.rpx2px(this.cardMessageHeight),d=e?this.formatCardMessage:o;e?this.stats("view","b_movie_04fcuj4b_mv",{movie_id:i,topic_id:a}):this.stats("view","b_movie_g2uzdk8d_mv",{movie_id:i,topic_id:a}),this.setData({introductionHeight:n.px2rpx(c),cardMessage:d,isMessageSwitchOn:!e})},tabClick:function(t){var e=t.currentTarget.dataset.type,o="hot"===e?0:T-x;this.scrollToBar();var i=wx.createAnimation({duration:300,timingFunction:"ease",delay:0});i.translateX(n.rpx2px(o)).step(),this.setData({activeTab:e,lineAnimation:i.export()})},syncApproveStatus:function(t){var e=t.id,o=t.status,i=t.newUpCount,n=this.selectComponent("#comment-"+e);n&&n.resetComment(o,i)},openCommentModal:function(t){var e=this,o=t.cid,i=t.me,n=t.index,a=t.user,s=t.ugcType,r=t.isNeedScroll,c=void 0!==r&&r;this.setData({chooseCommentCid:o,pointIndex:i?-1:n,commentUserId:a,chooseUgcType:s,isNeedScroll:c},(function(){e.selectComponent("#commentBottomModal").handleBottomModalShow()}))},closeCommentModal:function(){this.selectComponent("#commentBottomModal").closeBottomModal()},componentApprove:function(t){if(this.lastCommentApprove&&this.lastCommentApprove!==t){var e=this.selectComponent("#comment-"+this.lastCommentApprove);e&&e.toggleShowShareBtn("",!0)}this.lastCommentApprove=t},sharePreCallback:function(t){var e=t.isShow,o=t.id,i=t.ugcType;this.cacheCommentContent="",e&&(this.getSingleComment(o,i),this.componentApprove(o))},getSingleComment:function(t,e){var o=this;return u(t,this.data.topicId,e).then((function(t){t.data&&t.data.id&&(o.cacheCommentContent=t.data.content)})).catch((function(t){o.handleError(t)}))},pageTap:function(){this.componentApprove()},onShareAppMessage:function(t){var e,o=t.target&&t.target.dataset||{},i=o.type,a=void 0===i?"":i,s=o.cid,r=o.single,c=o.ugcType,d=this.data,m=d.topicInfo,u=d.movieId,h=d.topicId,p="comment"===a&&r?{movieId:u,topicId:h,commentId:s,ugcType:c}:{movieId:u,topicId:h},v="/pages/commentsub/topic?"+n.shareParams(p),l="pages/movie/index?redirect="+(v=encodeURIComponent(v)),f="嘿～我发现个话题很有意思，分享给你看看",g="comment"===a?"b_movie_djmhxoxf_mc":"b_u4f6iixo",I=11==c?"movie":74==c?"discussion":"";return e=r?"comment":"topic","comment"===a&&r&&(f="#"+m.topicName+"#"+this.cacheCommentContent),this.stats(g,{movie_id:u,topic_id:h,type:I,index:e,custom:{type:e}}),{title:f,path:l}},shareCircle:function(t){var e=t.currentTarget&&t.currentTarget.dataset||{},o=e.cid,i=e.index,a=void 0===i?-1:i,s=e.ugc_type,r=this.data,c=r.movieId,d=r.topicId,m=r.topicInfo,u=m.topicName,h=m.viewcount,p=m.moviePhoto,v={movie_id:c,topic_id:d,index:"comment",type:11===s?"movie":"discussion",custom:{type:"comment",index:a}};this.stats("b_movie_sp3e26l4_mc",v),n.goto("/pages/commentsub/topic-share?movieId="+c+"&commentId="+o+"&topicId="+d+"&topicName="+u+"&viewcount="+h+"&type=1&ugcType="+s+"&moviePhoto="+p)},shareTopicCircle:function(){var t=this.data,e=t.movieId,o=t.topicId,i=t.topicInfo,a=i.topicName,s=i.viewcount,r=i.moviePhoto,c=i.count,d={movie_id:e,topic_id:o,index:"topic",custom:{type:"topic"}};this.stats("b_movie_sp3e26l4_mc",d),n.goto("/pages/commentsub/topic-share?movieId="+e+"&topicId="+o+"&topicName="+a+"&viewcount="+s+"&type=2&total="+c+"&moviePhoto="+r)},handleVoteDone:function(){var t=this.data.topicInfo.vote||{},e=t.residueTime,o=t.voted;e<=0||this.voteEnd?this.toast("投票失败，投票已过期"):o&&this.toast("每人只能投一次票哦")},handleVote:function(t){var i=this;return o(regeneratorRuntime.mark((function a(){var s,r,c,d,m,u,p,v,l,f,C,b;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s=i.data.topicInfo.vote||{},r=s.residueTime,c=s.id,d=s.voted,m=s.version,u=i.data,p=u.movieId,v=u.topicId,l=u.voteData,f=t&&t.currentTarget.dataset||l,C=f.optionid,b=f.title,!(r<=0||i.voteEnd)){a.next=6;break}return i.toast("投票失败，投票已过期"),a.abrupt("return");case 6:if(!d){a.next=9;break}return i.toast("每人只能投一次票哦"),a.abrupt("return");case 9:n.checkLogin({warn:"投票前请先登陆",success:function(){var t=o(regeneratorRuntime.mark((function t(){var o,a,s,r,d,u,f,w,y;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o={voteId:c,userId:n.$user.userId,optionIds:[C],version:m},t.next=3,g(o);case 3:if(!(a=t.sent).success){t.next=12;break}return t.next=7,I(a.data.voteId);case 7:s=t.sent,(r=s&&s.data).id&&(u=h(r),i.stats("b_movie_dqzviyvv_mc",{movie_id:p,topic_id:v,custom:{title:b,vote_id:r.id}}),i.setData((e(d={},"topicInfo.vote",u),e(d,"isShowAllChoice",!0),d),(function(){l||setTimeout((function(){i.setInputModalShow()}),500)}))),t.next=13;break;case 12:a.error&&(f=a.error,w=f.code,y=f.message,i.toast(y,2e3),w!=M&&w!=_||i.getTopicDetail());case 13:case"end":return t.stop()}}),t,i)})));return function(){return t.apply(this,arguments)}}()});case 10:case"end":return a.stop()}}),a,i)})))()},showMoreChoice:function(){var t=this.data,e=t.isShowAllChoice,o=t.movieId,i=t.topicId,n=t.topicInfo;this.stats("b_movie_hukvfi7o_mc",{movie_id:o,topic_id:i,type:e?2:1,custom:{vote_id:n.vote&&n.vote.id||""}}),this.setData({isShowAllChoice:!e})},refreshVoteInfo:function(){var t=this,o=this.data.topicInfo;o.vote&&o.vote.id&&I(o.vote.id).then((function(o){t.setData(e({},"topicInfo.vote",o.data))})).catch((function(e){t.handleError(e)}))},writeDiscuss:function(t){var e=n.getPropSafely("currentTarget.dataset",t,{}).type,o=this.data.myComment,i="create"===e?{}:void 0===o?{}:o;this.setInputModalShow(i)},setInputModalStatus:function(t){this.setData({openInputModal:t,pageScroll:this.pageScroll})},setInputModalShow:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.setInputModalStatus(!0),this.selectComponent("#discussInputModal").handleModalShow(t)},freshVoteTime:function(t){var o=this;this.voteTimer&&(this.voteTimer=null),this.voteTimer=setInterval((function(){t-3e4<=0?(t=0,clearInterval(o.voteTimer),o.getTopicDetail(),o.voteEnd=!0):t-=3e4,o.setData(e({},"topicInfo.vote.residueTime",p(t)))}),3e4)},subscribeMessage:function(){var t=this;return o(regeneratorRuntime.mark((function e(){var i,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data.topicInfo.vote,!((a=void 0===i?{}:i).residueTime<=0)){e.next=4;break}return t.toast("投票已结束"),e.abrupt("return");case 4:n.checkLogin({warn:"订阅前请先登录",success:function(){var e=o(regeneratorRuntime.mark((function e(){var o,i,n,s;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,C(a.id);case 2:if((o=e.sent).success){e.next=7;break}return(i=o.error&&o.error.message||"")&&t.toast(i),e.abrupt("return");case 7:if(!(n=!!o.data&&o.data.subscribeStatus)){e.next=12;break}t.setVoteSubscribe(!n),e.next=16;break;case 12:return e.next=14,t.requestSubscribeMessage({tplKey:"topic_vote",scene:"vote_"+a.id,biz:"media",isShowGuide:!0,isShowReOpenGuide:!0,subscribeMsgCustomNav:!0}).catch((function(t){return t}));case 14:(s=e.sent).success&&s.allAccept?t.setVoteSubscribe(!n):t.toast("订阅失败，请先进行授权");case 16:case"end":return e.stop()}}),e,t)})));return function(){return e.apply(this,arguments)}}()});case 5:case"end":return e.stop()}}),e,t)})))()},setVoteSubscribe:function(t){var e=this,o=this.data.topicInfo.vote,i=t?1:0,n=t?"已订阅，有结果将通知您":"取消订阅成功";b({voteId:o.id,subscribeStatus:i}).then((function(o){o.success?(e.toast(n),e.setData({subscribeStatus:t})):e.toast("订阅失败，请重试")})).catch((function(t){e.toast("订阅失败，请重试"),e.handleError(t)}))},refreshMyComments:function(){var t=this;wx.pageScrollTo({scrollTop:0,duration:0,success:function(){t.getMyTopicsList(!0)}})},getContentFromInput:function(t){this.cacheCommentContent=t.replace(/&ensp;/g," ")},checkAndLocate:function(){var t=this,e=this.data,o=e.locationId,i=e.noCount,a=this.renderMineDone&&this.renderTopicDone&&this.renderCommentsDone;a&&Number(o)&&!this.locationDone&&(this.scrollToComment(o),this.locationDone=!0),a&&i&&JSON.parse(i)&&!this.modalDone&&(n.checkLogin({warn:"",success:function(){t.setInputModalShow()}}),this.modalDone=!0),a&&this.fromMarket&&!this.data.fromMarket&&(this.setData({fromMarket:!0}),this.setInputModalShow())},deleteCallback:function(){this.getMyTopicsList(),this.refreshComments()},showCrawlerVerify:function(t,e,o){var i=this;wx.hideToast(),wx.hideLoading(),this.selectComponent("#discussInputModal").onBlur(),this.setData({showSlideVerify:!0},(function(){i.Slider=i.selectComponent("#slider"),i.Slider&&i.Slider.showSlider({requestCode:t,showCloseBtn:!1})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/topic.js'});require("pages/commentsub/topic.js");$gwx25_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_5 || [];
function gz$gwx25_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'topic-list-view'])
Z([a,[3,'border-left-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']],[3,';border-bottom-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']]])
Z([[6],[[7],[3,'navigation']],[3,'navigationBtns']])
Z([3,'customNavigtaion'])
Z([[6],[[7],[3,'navigation']],[3,'navigationBgColor']])
Z([[6],[[7],[3,'navigation']],[3,'navigationText']])
Z([a,[3,'color: '],z[1][2],[3,';']])
Z([[6],[[7],[3,'users']],[3,'length']])
Z([[7],[3,'topicList']])
Z([3,'index'])
Z([3,'jumpToDetail'])
Z([3,'list scroll-view-stats'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'commentCount']],[1,0]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'vote']]])
Z([[6],[[7],[3,'item']],[3,'topicId']])
Z([[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'topic_id',[[6],[[7],[3,'item']],[3,'topicId']]]])
Z([3,'b_movie_cv60g8ov_mv'])
Z(z[10])
Z([3,'title'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'hot']],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'major']]])
Z(z[10])
Z([a,[3,'hot-list scroll-view-stats '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'major']],[1,'hot-list-top'],[1,'']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'hot']],[[6],[[6],[[7],[3,'item']],[3,'hotComment']],[3,'id']],[1,'']])
Z(z[13])
Z([3,'b_movie_ytvtyeeb_mc'])
Z([[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'topic_id',[[6],[[7],[3,'item']],[3,'topicId']]]],[[8],'type',[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'hot']],[1,'comment'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'major']],[1,'creator'],[1,'']]]]])
Z([3,'b_movie_ytvtyeeb_mv'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'major']])
Z([a,[3,'title-view '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'major']],[1,'title-top'],[1,'']]])
Z([3,'title-left'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'hot']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'major']],[[6],[[6],[[7],[3,'item']],[3,'majorComment']],[3,'vipInfo']]])
Z([3,'title-right'])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'hotComment']],[3,'upCount']],[[6],[[6],[[7],[3,'item']],[3,'majorComment']],[3,'upCount']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'hotComment']],[3,'replyCount']],[[6],[[6],[[7],[3,'item']],[3,'majorComment']],[3,'replyCount']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'vote']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'vote']],[3,'type']],[1,1]]])
Z([3,'pk scroll-view-stats'])
Z(z[25])
Z([[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'topic_id',[[6],[[7],[3,'item']],[3,'topicId']]]],[[8],'type',[1,'vote']]])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'vote']],[3,'title']])
Z([[6],[[6],[[7],[3,'item']],[3,'vote']],[3,'maoyanVoteOptionVOS']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'renderTag']],[1,'vote']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'vote']],[3,'type']],[1,2]]])
Z(z[10])
Z([3,'options scroll-view-stats'])
Z(z[13])
Z(z[25])
Z(z[39])
Z(z[27])
Z(z[42])
Z([3,'item-view'])
Z([3,'idx'])
Z([3,'options'])
Z(z[42])
Z(z[52])
Z([[2,'<='],[[7],[3,'idx']],[1,2]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'vote']],[3,'maoyanVoteOptionVOS']],[3,'length']],[1,3]])
Z([[7],[3,'showShareBtns']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_5=true;
var x=['./pages/commentsub/topic-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_5_1()
var oLD=e_[x[0]].j
var cMD=_n('view')
_rz(z,cMD,'class',0,e,s,gg)
var aPD=_mz(z,'customnavigation',['showBackImage',-1,'backImageStyle',1,'customBtns',1,'id',2,'navBgColor',3,'navigationText',4,'navigationTextStyle',5],[],e,s,gg)
_(cMD,aPD)
var oND=_v()
_(cMD,oND)
if(_oz(z,7,e,s,gg)){oND.wxVkey=1
}
var tQD=_v()
_(cMD,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_mz(z,'view',['catchtap',10,'class',1,'data-no-count',2,'data-topic-id',3,'data-val_lab',4,'data-view_bid',5],[],oTD,bSD,gg)
var c1D=_mz(z,'view',['catchtap',16,'class',1,'data-topic-id',2],[],oTD,bSD,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,19,oTD,bSD,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
_(fWD,c1D)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,20,oTD,bSD,gg)){cXD.wxVkey=1
var l3D=_mz(z,'view',['catchtap',21,'class',1,'data-comment-id',2,'data-topic-id',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6],[],oTD,bSD,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,28,oTD,bSD,gg)){a4D.wxVkey=1
}
var t5D=_n('view')
_rz(z,t5D,'class',29,oTD,bSD,gg)
var e6D=_n('view')
_rz(z,e6D,'class',30,oTD,bSD,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,31,oTD,bSD,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,32,oTD,bSD,gg)){o8D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
_(t5D,e6D)
var x9D=_n('view')
_rz(z,x9D,'class',33,oTD,bSD,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,34,oTD,bSD,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,35,oTD,bSD,gg)){fAE.wxVkey=1
}
o0D.wxXCkey=1
fAE.wxXCkey=1
_(t5D,x9D)
_(l3D,t5D)
a4D.wxXCkey=1
_(cXD,l3D)
}
var hYD=_v()
_(fWD,hYD)
if(_oz(z,36,oTD,bSD,gg)){hYD.wxVkey=1
var cBE=_mz(z,'view',['class',37,'data-val_bid',1,'data-val_lab',2,'data-view_bid',3],[],oTD,bSD,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,41,oTD,bSD,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,42,oTD,bSD,gg)){oDE.wxVkey=1
}
hCE.wxXCkey=1
oDE.wxXCkey=1
_(hYD,cBE)
}
var oZD=_v()
_(fWD,oZD)
if(_oz(z,43,oTD,bSD,gg)){oZD.wxVkey=1
var cEE=_mz(z,'view',['catchtap',44,'class',1,'data-topic-id',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],oTD,bSD,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,50,oTD,bSD,gg)){oFE.wxVkey=1
var lGE=_n('view')
_rz(z,lGE,'class',51,oTD,bSD,gg)
var tIE=_v()
_(lGE,tIE)
var eJE=function(oLE,bKE,xME,gg){
var fOE=_v()
_(xME,fOE)
if(_oz(z,56,oLE,bKE,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return xME
}
tIE.wxXCkey=2
_2z(z,54,eJE,oTD,bSD,gg,tIE,'options','idx','idx')
var aHE=_v()
_(lGE,aHE)
if(_oz(z,57,oTD,bSD,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
_(oFE,lGE)
}
oFE.wxXCkey=1
_(oZD,cEE)
}
cXD.wxXCkey=1
hYD.wxXCkey=1
oZD.wxXCkey=1
_(xUD,fWD)
return xUD
}
tQD.wxXCkey=2
_2z(z,8,eRD,e,s,gg,tQD,'item','index','index')
var lOD=_v()
_(cMD,lOD)
if(_oz(z,58,e,s,gg)){lOD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
_(r,cMD)
_ic(x[1],e_,x[0],e,s,r,gg);
oLD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/topic-list.wxml'] = [$gwx25_XC_5, './pages/commentsub/topic-list.wxml'];else __wxAppCode__['pages/commentsub/topic-list.wxml'] = $gwx25_XC_5( './pages/commentsub/topic-list.wxml' );
	;__wxRoute = "pages/commentsub/topic-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/topic-list.js";define("pages/commentsub/topic-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,i,o){return i in t?Object.defineProperty(t,i,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[i]=o,t}var i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var o=arguments[i];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(t[n]=o[n])}return t},o=getApp(),n=require("./scripts/topic"),e=n.hotList,a=n.movieInfo,r=n.hotListFormat,s=require("../movie/scripts/comment").numberFormat;o.MoviePage({val_cid:"c_movie_ksw9ji99",data:{navigation:{navigationText:"",navigationTextStyle:"#fff",navigationBgColor:"#000",navigationBtns:[]},showShareBtns:!1},onLoad:function(t){var i=this;this.initNavigation("white",t),this.setData({movieId:t.movieId},(function(){i.getMovieInfo()})),wx.showShareMenu&&wx.showShareMenu()},onShow:function(){this.getHotList()},initNavigation:function(i,o){var n=this,e=this.data.navigation.navigationBtns,a=(this.data||o).movieId,r="right: 222rpx",s=40,c=26;if("function"==typeof wx.getMenuButtonBoundingClientRect){var g=wx.getMenuButtonBoundingClientRect();g&&(g.top&&(c=g.top),g.height&&(s=g.height/4*5),g.left&&(r="left: "+(g.left-s-6)+"px"))}var v;v="black"===i?"border:1rpx solid rgba(211,211,211,0.3);":"background:rgba(0,0,0,0.15);border:1rpx solid rgba(255,255,255,0.25);",(!e.length||e.length&&e[0].color!==i)&&this.setData(t({},"navigation.navigationBtns",[{id:1,color:i,src:"black"===i?"https://p0.meituan.net/scarlett/3d63b7767cad2a1307ae61e558f962a3886.png":"https://p1.meituan.net/scarlett/e8c6322ce39ca17bead69e41858728fe943.png",extraStyle:"position: absolute; "+r+";top: "+c+"px;box-sizing:border-box;width: "+s+"px;height: 32px;border-radius: 32rpx;display: flex;justify-content:center;align-items:center;"+v,extraImageStyle:"width: 15px; height: 15px;",itemClicked:function(){n.stats("b_movie_lnbx9mjy_mc",{movie_id:a}),n.setData({showShareBtns:!0})}}]))},hideShareBtns:function(){this.setData({showShareBtns:!1})},getMovieInfo:function(){var i=this;a(this.data.movieId).then((function(o){if(o.success){var n=o.data,e=n.nm,a=n.backgroundColor;i.setData(t({movieName:e,backgroundColor:a},"navigation.navigationBgColor",a))}})).catch((function(t){i.handleError(t)}))},getHotList:function(){var t=this;e(this.options.movieId).then((function(n){if(n.data){var e=n.data,a=e.moviePhoto,c=e.topicList,g=void 0===c?[]:c,v=e.commentCount,h=e.users,d=void 0===h?[]:h,u=r(g),l=d.length&&d.map((function(t){return t.nickname.length>2&&(t.nickname=t.nickname.slice(0,2)+"…"),t}));t.setData(i({},n.data,{moviePhoto:o.img(a,750,324),topicList:u,renderCommentCount:s(v),users:l}),(function(){t.viewReport()}))}})).catch((function(i){t.handleError(i)}))},onPageScroll:function(t){var o=t.scrollTop,n=this.data,e=n.navigation,a="",r=n.backgroundColor,s="#ffffff",c="white";o>=44&&(a="#猫眼热议",r="#ffffff",s="#000000",c="black"),e.navigationText===a&&e.navigationBgColor===r||(this.setData({navigation:i({},e,{navigationText:a,navigationTextStyle:s,navigationBgColor:r})}),wx.setNavigationBarColor({frontColor:s,backgroundColor:r}),this.initNavigation(c))},onPullDownRefresh:function(){this.getHotList()},jumpToDetail:function(t){var i=this.data.movieId,n=t&&t.currentTarget.dataset,e=n.noCount,a=n.commentId,r=n.voteId,s=n.voteTitle,c=n.topicId,g={optionid:r,title:s};this.stats("b_movie_cv60g8ov_mc",{movieId:i,topicId:c}),o.goto("/pages/commentsub/topic?movieId="+i+"&topicId="+c+"&noCount="+!!e+"&locationId="+a+"&voteData="+JSON.stringify(g))},onShareAppMessage:function(){var t=this.data,i=t.count,o=t.movieId;return{title:"有"+i+"个话题正在【猫眼热议】讨论中",path:"pages/movie/index?redirect="+encodeURIComponent("/pages/commentsub/topic-list?movieId="+o)}},jumpToShare:function(){var t=this.data.movieId;o.goto("/pages/commentsub/topic-list-share?movieId="+t)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/topic-list.js'});require("pages/commentsub/topic-list.js");$gwx25_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_6 || [];
function gz$gwx25_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imageHeight']])
Z([[7],[3,'shareImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_6=true;
var x=['./pages/commentsub/topic-list-share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_6_1()
var hQE=e_[x[0]].j
var oRE=_v()
_(r,oRE)
if(_oz(z,0,e,s,gg)){oRE.wxVkey=1
var cSE=_v()
_(oRE,cSE)
if(_oz(z,1,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oRE.wxXCkey=1
hQE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/topic-list-share.wxml'] = [$gwx25_XC_6, './pages/commentsub/topic-list-share.wxml'];else __wxAppCode__['pages/commentsub/topic-list-share.wxml'] = $gwx25_XC_6( './pages/commentsub/topic-list-share.wxml' );
	;__wxRoute = "pages/commentsub/topic-list-share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/topic-list-share.js";define("pages/commentsub/topic-list-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(o,i){try{var a=e[o](i),s=a.value}catch(t){return void n(t)}if(!a.done)return Promise.resolve(s).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},n=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var n=[],r=!0,o=!1,i=void 0;try{for(var a,s=t[Symbol.iterator]();!(r=(a=s.next()).done)&&(n.push(a.value),!e||n.length!==e);r=!0);}catch(t){o=!0,i=t}finally{try{!r&&s.return&&s.return()}finally{if(o)throw i}}return n}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("../../scripts/wxacode-unlimit"),o=getApp(),i=require("../movie/scripts/comment").numberFormat,a=require("./static/_constant").MOVIE_PHOTO,s=require("./scripts/topic"),c=s.hotList,u=s.movieInfo,h=s.hotListFormat,m=require("./static/_topic_list").getShareImage;o.MoviePage({val_cid:"c_movie_ksw9ji99",data:{hasAuth:!1},initData:function(){var t=this,r=this.options.movieId;r&&Promise.all([this.getMovieInfo(r),this.getHotList(r),this.getQrcode(r)]).then((function(r){var i=n(r,3),a=i[0],s=i[1],c=i[2],u=a.img,h=o.img(u,{w:96,h:134}),m=e({},a,s,{posterUrl:h,qrCode:c});t.setData(m),t.drawImage(m)}))},onShareAppMessage:function(t){var e=this.data,n="有"+e.commentCount+"个话题正在【猫眼热议】讨论中",r={movie_id:e.id,custom:{type:"system"}};this.stats("b_u4f6iixo",r);var i="/pages/commentsub/topic-list-share?"+o.shareParams(this.options);return{title:n,path:"pages/movie/index?redirect="+(i=encodeURIComponent(i))}},onLoad:function(t){wx.showLoading({title:"正在生成评论"}),this.options=t,this.initData()},getMovieInfo:function(t){var e=this;return u(t).then((function(t){if(t.success)return t.data})).catch((function(t){e.handleError(t)}))},getHotList:function(t){var n=this;return c(t).then((function(t){var n=t.data,r=n.moviePhoto,s=n.topicList,c=void 0===s?[]:s,u=n.commentCount,m=h(c);u=i(u);var f=o.img(r,750,212)||a,p=o.img(r,750,1200);return e({},t.data,{topicList:m,topicBg:f,topicBlurBg:p,commentCount:u})})).catch((function(t){n.handleError(t)}))},getQrcode:function(t){return(0,r.getWxcode)({pageurl:"/pages/commentsub/topic-list",scene:{movieId:t,lstype:"qr"},width:130}).then((function(t){return t}))},drawImage:function(e){var n=this;return t(regeneratorRuntime.mark((function r(){var i,a,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:i=m(e),a=i.drawData,s=a.height,o.generateImage(i).then(function(){var e=t(regeneratorRuntime.mark((function t(e){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.downloadPromise(e);case 2:if(!(r=t.sent)){t.next=8;break}n.setData({shareImage:r,imageHeight:s}),wx.hideLoading(),t.next=9;break;case 8:throw new Error("评论页图生成失败");case 9:case"end":return t.stop()}}),t,n)})));return function(t){return e.apply(this,arguments)}}()).catch((function(t){n.reportError(t)}));case 4:case"end":return r.stop()}}),r,n)})))()},downloadPromise:function(t){return new Promise((function(e,n){/^((http|wxfile):\/\/tmp)/.test(t)?e(t):wx.downloadFile({url:t.replace(/^(http:\/\/)/,"https://"),success:function(t){e(t.tempFilePath)},fail:function(t){n(t)}})}))},saveShareImg:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r,i,a,s,c,u,h,f;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(n=e).data.needCheckAuth){t.next=4;break}return n.toast("您未授权保存到相册，请开启授权～"),t.abrupt("return");case 4:return wx.showLoading({title:"分享图生成中..."}),r=m(n.data,!0),t.next=8,o.generateImage(r);case 8:return i=t.sent,t.next=11,e.downloadPromise(i);case 11:a=t.sent,o.saveImageToPhotosAlbum({filePath:a,reportParams:n.getReportShareParams(),success:function(t){n.toast("已保存到你的相册，快去分享吧!")},fail:function(t){n.toast("保存分享图失败，请稍后重试")},complete:function(){wx.hideLoading()}}),s=e.options,c=s.movieId,u=s.topicId,h=s.commentId,f=void 0===h?"":h,e.stats("b_movie_n24lhrao_mc",{movie_id:c,topic_id:u,custom:{commentId:f}});case 15:case"end":return t.stop()}}),t,e)})))()},getReportShareParams:function(){return this.options},openSettingCallback:function(){var t=void 0;wx.getSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?t.setData({needCheckAuth:!1}):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.setData({needCheckAuth:!1})},fail:function(){t.toast("需手动打开保存到相册授权才可生成朋友圈分享图～"),t.setData({needCheckAuth:!0})}})}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/topic-list-share.js'});require("pages/commentsub/topic-list-share.js");$gwx25_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_7 || [];
function gz$gwx25_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imageHeight']])
Z([[7],[3,'shareImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_7=true;
var x=['./pages/commentsub/topic-share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_7_1()
var lUE=e_[x[0]].j
var aVE=_v()
_(r,aVE)
if(_oz(z,0,e,s,gg)){aVE.wxVkey=1
var tWE=_v()
_(aVE,tWE)
if(_oz(z,1,e,s,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
aVE.wxXCkey=1
lUE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/topic-share.wxml'] = [$gwx25_XC_7, './pages/commentsub/topic-share.wxml'];else __wxAppCode__['pages/commentsub/topic-share.wxml'] = $gwx25_XC_7( './pages/commentsub/topic-share.wxml' );
	;__wxRoute = "pages/commentsub/topic-share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/topic-share.js";define("pages/commentsub/topic-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function n(i,r){try{var a=e[i](r),s=a.value}catch(t){return void o(t)}if(!a.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(t[n]=o[n])}return t},o=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var o=[],n=!0,i=!1,r=void 0;try{for(var a,s=t[Symbol.iterator]();!(n=(a=s.next()).done)&&(o.push(a.value),!e||o.length!==e);n=!0);}catch(t){i=!0,r=t}finally{try{!n&&s.return&&s.return()}finally{if(i)throw r}}return o}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=require("../../scripts/wxacode-unlimit"),i=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}(require("../movie/scripts/comment")),r=getApp(),a=require("../movie/scripts/comment"),s=a.formatTagNumber,c=a.numberFormat,m=require("../movie/_comment").formatComments,u=require("../../scripts/movie").topic_layered,d=require("../../scripts/icons"),p=require("./static/_constant"),h=p.DRAW_TYPE,v=p.MOVIE_PHOTO,f=p.UGC_TYPE,l=require("./static/_common"),g=l.cutstr,I=l.get2RowsList,w=l.getContentTextList,y=require("./static/_layout").getTopicShare,x=require("./scripts/topic").movieInfo;r.MoviePage({val_cid:"c_movie_a5j1b3ih",data:{hasAuth:!1},initData:function(){var t=this.options.type,e=void 0===t?h.Info:t;parseInt(e)==h.Info?this.getCommentInfo(this.options):this.getCommentList(this.options)},getTopic:function(t){var e=this,o=t.movieId,n=t.topicId;return r.request().get("/review/topic/topic.json").header({token:r.$user.token}).query({topicId:n,movieId:o}).host("api").end().then((function(t){var o=t.body.data,n=void 0===o?{}:o,i=e.options.type,a=void 0===i?h.Info:i,m=n.topicName,u=n.viewcount,d=n.count,p=n.vote,f=n.showVote,l=void 0!==f&&f,I=n.moviePhoto;m=g(m,28),d=s(d),u=u&&u>0?c(u)+"次浏览":"",p&&p.title&&(p.title=g(p.title,33)),p&&p.number&&(p.number=c(p.number)),p&&(p.showVote=l),I||(I=v);var w=r.img(I,{w:690,h:358}),y=r.img(I,{w:750,h:1200});return{vote:p,moviePhoto:r.img(n.moviePhoto),topicName:m,total:d,viewcount:u,type:parseInt(a),topicBg:w,topicBlurBg:y}}))},getCommentsList:function(t){var e=this,o=t.movieId,n=t.topicId;return u({movieId:o,userId:r.$user.userId,topicId:n,ts:0,offset:0,limit:10,truncatedText:!0}).then((function(t){var e=t.data,o=e.hotComments,n=void 0===o?[]:o,i=e.myComment,r=void 0===i?null:i;return n=m(n),r&&(r=m(r)),{hotComments:n,myComment:r}})).catch((function(t){e.data&&e.data.comments&&e.data.comments.length?e.handleError(t):e.handleError(t,"page")}))},getCommentInfo:function(t){var n=this,r=t.movieId,a=t.topicId,s=t.commentId,c=t.ugcType;r&&a&&Promise.all([this.getTopic({movieId:r,topicId:a}),this.getQrcode({movieId:r,topicId:a,commentId:s,ugcType:c}),this.getMovie(r),i.getComment(s,a,c)]).then((function(t){var i=o(t,4),r=i[0],a=i[1],s=i[2],c=i[3].data||{};c=m(c),c=n.fixComment(c,!0);var u=e({qrCode:a},s,r,c);n.setData(u),n.drawImage(u)}))},fixComment:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=t.nick,n=t.content,i=t.avatarUrl,a=t.userId,c=void 0===a?"":a,m=t.userLevel,u=t.replyCount,p=void 0===u?"":u,h=t.upCount,v=t.showVote,f=void 0!==v&&v,l=t.commentVoteInfo,y=t.imax,x=t.extInfo,C=d.levelNums["lv"+m+"-blackfont"];p<=0&&(p=""),h<=0&&(h=""),p&&p>0&&(p=s(p)),h&&h>0&&(h=s(h)),o&&(o=g(o,13)),n=n.replace(new RegExp("&ensp;","g")," ");var b=e?w(n):I(n),P=b.length,_=f&&l&&l.id>0,T=202;return 1===P?T=_?216:164:2===P&&_&&(T=252),{nick:o,content:n,avatarUrl:i,userLevel:m,levelUrl:C,replyCount:p,upCount:h,isMyComment:c===r.getPropSafely("$user.userId",r,""),showMyVote:_,commentVoteInfo:l,textList:b,location:{splitHeihgt:24,itemHeight:T},imaxUrl:y&&x&&x.imaxUrl?x.imaxUrl:""}},getCommentList:function(t){var n=this,i=t.movieId,r=t.topicId,a=t.ugcType;i&&r&&Promise.all([this.getTopic({movieId:i,topicId:r}),this.getQrcode({movieId:i,topicId:r,ugcType:a}),this.getMovie(i),this.getCommentsList({movieId:i,topicId:r})]).then((function(t){var i=o(t,4),a=i[0],s=i[1],c=i[2],m=i[3],u=m.hotComments,d=m.myComment,p=n.mergeCommentList({topic:a,hotComments:u,topicId:r,myComment:d}),h=e({qrCode:s,list:p},c,a);n.setData(h),n.drawImage(h)}))},mergeCommentList:function(t){var e=this,o=t.hotComments,n=t.myComment,i=[],r=(n||{}).id,a=void 0===r?0:r;return n&&a&&n.content&&i.push(this.fixComment(n)),o.map((function(t){if(t.content&&a!==t.id){var o=e.fixComment(t);i.push(o)}})),i},onShareAppMessage:function(t){var e=this.options,o=e.movieId,n=e.topicId,i=e.topicName,a=e.type,s=e.commentId,c=void 0===s?-1:s,m=e.ugcType,u=void 0===m?11:m,d="嘿～我发现个话题很有意思，分享给你看看";parseInt(a)==h.Info&&(d="#"+i+"#"+this.data.content);var p={movie_id:o,topic_id:n,type:f[u],custom:{commentId:c,type:"system"}};this.stats("b_u4f6iixo",p);var v="/pages/commentsub/topic-share?"+r.shareParams(this.options);return{title:d,path:"pages/movie/index?redirect="+(v=encodeURIComponent(v))}},onLoad:function(t){wx.showLoading({title:"正在生成评论"}),this.options=t,this.initData()},getMovie:function(t){return x(t).then((function(t){var o=t.data,n=o.img,i=o.wish,a=o.sc,s=o.nm,c=(o.seecount,function(t,e){var o={};for(var n in t)e.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(t,n)&&(o[n]=t[n]);return o}(o,["img","wish","sc","nm","seecount"])),m=r.img(n,{w:96,h:134});return a&&(a=Number(a).toFixed(1)),e({},c,{wish:i,sc:a,posterUrl:m,movieName:s})}))},getQrcode:function(t){var e=t.movieId,o=t.topicId,i=t.commentId,r=void 0===i?"":i,a=t.ugcType,s=void 0===a?"":a;return(0,n.getWxcode)({pageurl:"/pages/commentsub/topic",scene:{movieId:e,topicId:o,commentId:r,ugcType:s,lstype:"qr"},width:130}).then((function(t){return t}))},drawImage:function(e){var o=this;return t(regeneratorRuntime.mark((function n(){var i,a,s;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:i=y(e),a=i.drawData,s=a.height,r.generateImage(i).then(function(){var e=t(regeneratorRuntime.mark((function t(e){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.downloadPromise(e);case 2:if(!(n=t.sent)){t.next=8;break}o.setData({shareImage:n,imageHeight:s}),wx.hideLoading(),t.next=9;break;case 8:throw new Error("评论页图生成失败");case 9:case"end":return t.stop()}}),t,o)})));return function(t){return e.apply(this,arguments)}}()).catch((function(t){o.reportError(t)}));case 4:case"end":return n.stop()}}),n,o)})))()},downloadPromise:function(t){return new Promise((function(e,o){/^((http|wxfile):\/\/tmp)/.test(t)?e(t):wx.downloadFile({url:t.replace(/^(http:\/\/)/,"https://"),success:function(t){e(t.tempFilePath)},fail:function(t){o(t)}})}))},saveShareImg:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var o,n,i,a,s,c,m,u,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(o=e).data.needCheckAuth){t.next=4;break}return o.toast("您未授权保存到相册，请开启授权～"),t.abrupt("return");case 4:return wx.showLoading({title:"分享图生成中..."}),n=y(o.data,!0),t.next=8,r.generateImage(n);case 8:return i=t.sent,t.next=11,e.downloadPromise(i);case 11:a=t.sent,r.saveImageToPhotosAlbum({filePath:a,reportParams:o.getReportShareParams(),success:function(t){o.toast("已保存到你的相册，快去分享吧!")},fail:function(t){o.toast("保存分享图失败，请稍后重试")},complete:function(){wx.hideLoading()}}),s=e.options,c=s.movieId,m=s.topicId,u=s.commentId,d=void 0===u?"":u,e.stats("b_movie_n24lhrao_mc",{movie_id:c,topic_id:m,custom:{commentId:d}});case 15:case"end":return t.stop()}}),t,e)})))()},getReportShareParams:function(){return this.options},openSettingCallback:function(){var t=void 0;wx.getSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?t.setData({needCheckAuth:!1}):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.setData({needCheckAuth:!1})},fail:function(){t.toast("需手动打开保存到相册授权才可生成朋友圈分享图～"),t.setData({needCheckAuth:!0})}})}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/topic-share.js'});require("pages/commentsub/topic-share.js");$gwx25_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_8 || [];
function gz$gwx25_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'movie']])
Z([3,'setShareImage'])
Z([3,'showSettingDialog'])
Z([3,'shareDialog'])
Z(z[0])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_8=true;
var x=['./pages/commentsub/watched.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_8_1()
var bYE=e_[x[0]].j
var oZE=_v()
_(r,oZE)
if(_oz(z,0,e,s,gg)){oZE.wxVkey=1
}
var o2E=_mz(z,'sharedialog',['noCustomNavigation',-1,'bindsetimage',1,'bindshowsetting',1,'id',2,'movieData',3],[],e,s,gg)
_(r,o2E)
var f3E=_mz(z,'dialog',['customClass',5,'id',1],[],e,s,gg)
_(r,f3E)
var x1E=_v()
_(r,x1E)
if(_oz(z,7,e,s,gg)){x1E.wxVkey=1
var c4E=_mz(z,'yoda-slider',['bind:sliderEvent',8,'id',1,'title',2],[],e,s,gg)
_(x1E,c4E)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oZE.wxXCkey=1
x1E.wxXCkey=1
x1E.wxXCkey=3
bYE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/watched.wxml'] = [$gwx25_XC_8, './pages/commentsub/watched.wxml'];else __wxAppCode__['pages/commentsub/watched.wxml'] = $gwx25_XC_8( './pages/commentsub/watched.wxml' );
	;__wxRoute = "pages/commentsub/watched";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/watched.js";define("pages/commentsub/watched.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o])}return e},i=require("../../scripts/utils"),o=(e=i)&&e.__esModule?e:{default:e},n=getApp(),s=n.require("scripts/movie"),a=s.movie,r=s.format,u=s.movieWish,c="本片尚未上映",h="本剧尚未上映";n.MoviePage({data:{placeholderText:"",movie:{}},val_cid:"c_movie_cxhxqs1v",onLoad:function(e){this.options=e,this.shareDialog=this.selectComponent("#shareDialog"),this.getMovie()},onShow:function(){},getMovie:function(){var e=this;this.loading(!0),a(this.options.movieId).then(r).then((function(t){e.loading(!1),e.setData({movie:t,ci:n.$location.city?n.$location.city.id:0,placeholderText:0===t.type?c:h})})).catch((function(t){e.loading(!1),e.reportError(t)}))},onTapLike:function(){var e=this;n.checkLogin({ignoreLogin:!0,warn:"添加想看前请先登录",success:function(){var i=e.data.movie||{},s=i.id,a=i.showst,r={userId:n.$user.id,token:n.$user.token,type:1===e.data.movie.wishst?0:1,business:2,clientType:"touch",uuid:n.$uuidV2},c=!!r.type?"post":"delete";"post"===c&&wx.vibrateShort({}),r.type&&e.shareDialog.showDialog(e.data.movie),!r.type||1!==e.data.movie.showst&&4!==e.data.movie.showst||e.subscribeMessage(),u({method:c,movieId:s,type:r.type,showst:a}).then((function(i){(i.data||{}).id===s?(e.setData({movie:t({},e.data.movie,{wishst:r.type})}),wx.hideToast(),wx.showToast({title:"已"+(r.type?"标记":"取消")+"想看",icon:"success",duration:1e3}),r.type&&(e.onShareAppMessage=function(t){if(e.shareImageUrl&&"button"===t.from&&"share-btn"===n.getPropSafely("dataset.type",t.target)){var i=n.$user.nickName||n.getPropSafely("wxUserInfo.userInfo.nickName",n.$user);return e.stats("b_movie_kovbuxuk_mc"),{title:i+"想看了《"+e.data.movie.nm+"》,快来看看吧",imageUrl:e.shareImageUrl,path:o.default.forwardShareURL("pages/movie/movie?movieId="+e.options.movieId+"&"+n.shareParams({lstype:"wechat"}))}}},e.timeout=setTimeout((function(){e.shareDialog.showLoading(e.data.movie)}),1e3))):e.toast((r.type?"标记":"取消")+"想看失败",1e3)})).catch((function(t){e.reportError(t)}))}})},subscribeMessage:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function o(n,s){try{var a=t[n](s),r=a.value}catch(e){return void i(e)}if(!a.done)return Promise.resolve(r).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(r)}("next")}))}}(regeneratorRuntime.mark((function t(){var i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.requestSubscribeMessage({tplKey:"wish",scene:"",biz:"media",isShowGuide:!0,isShowReOpenGuide:!0,subscribeMsgCustomNav:!0}).catch((function(e){return e}));case 2:(i=t.sent).success&&i.oneMoreAccept&&"single"===i.type&&e.toast("影片上映前会通知您～");case 4:case"end":return t.stop()}}),t,e)})))()},showSettingDialog:function(){var e=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"是否前往进行授权？",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.ensureDialog.hide()}},{text:"去授权",openType:"openSetting",clickFunc:function(){e.ensureDialog.hide()}}]})},hideDialog:function(){this.shareDialog.hideDialog(!0),this.ensureDialog&&this.ensureDialog.hide()},setShareImage:function(e){this.shareImageUrl=e.detail.url},onUnload:function(){clearTimeout(this.timeout)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/watched.js'});require("pages/commentsub/watched.js");