var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/vod/components/count-down-list/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/vod/components/third-part-user/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/vod/detail/index.json'] = {"disableScroll":true,"navigationBarTitleText":"","usingComponents":{"countdown":"../components/count-down-list/_index","thirdPartUser":"../components/third-part-user/_index","yoda-slider":"../../../components/yoda-sdk/component/slider/slider"}};
		__wxAppCode__['pages/vod/group-help/index.json'] = {"navigationBarTitleText":"在线看电影","enablePullDownRefresh":true,"usingComponents":{"thirdPartUser":"../components/third-part-user/_index"}};
		__wxAppCode__['pages/vod/invite/index.json'] = {"navigationBarTitleText":"请朋友看电影","usingComponents":{}};
		__wxAppCode__['pages/vod/order/index.json'] = {"navigationBarTitleText":"在线观影订单","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/vod/trailer/index.json'] = {"navigationBarTitleText":"精彩周边","usingComponents":{"yoda-slider":"../../../components/yoda-sdk/component/slider/slider"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/vod/components/count-down-list/_index.wxml"]=["./pages/vod/components/count-down-list/_groupitem.wxml",];__WXML_DEP__["./pages/vod/detail/index.wxml"]=["./footer.wxml","./tpl/count-down.wxml",];__WXML_DEP__["./pages/vod/group-help/index.wxml"]=["./footer.wxml","./pages/vod/group-help/tpl/group-activity/attention-dialog/_coverIndex.wxml","./pages/vod/group-help/tpl/group-activity/float-message/_index.wxml",];__WXML_DEP__["./pages/vod/invite/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/vod/order/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/vod/trailer/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27 || [];
function gz$gwx27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_1)return __WXML_GLOBAL__.ops_cached.$gwx27_1
__WXML_GLOBAL__.ops_cached.$gwx27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'groupitem'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_1);return __WXML_GLOBAL__.ops_cached.$gwx27_1
}
function gz$gwx27_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_2)return __WXML_GLOBAL__.ops_cached.$gwx27_2
__WXML_GLOBAL__.ops_cached.$gwx27_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'attentionDialog'])
Z([[7],[3,'showAttentionModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx27_2);return __WXML_GLOBAL__.ops_cached.$gwx27_2
}
function gz$gwx27_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_3)return __WXML_GLOBAL__.ops_cached.$gwx27_3
__WXML_GLOBAL__.ops_cached.$gwx27_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'attentionDialog'])
Z([[7],[3,'showAttentionModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx27_3);return __WXML_GLOBAL__.ops_cached.$gwx27_3
}
function gz$gwx27_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_4)return __WXML_GLOBAL__.ops_cached.$gwx27_4
__WXML_GLOBAL__.ops_cached.$gwx27_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'floatMsg'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_4);return __WXML_GLOBAL__.ops_cached.$gwx27_4
}
__WXML_GLOBAL__.ops_set.$gwx27=z;
__WXML_GLOBAL__.ops_init.$gwx27=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/vod/components/count-down-list/_groupitem.wxml','./pages/vod/group-help/tpl/group-activity/attention-dialog/_coverIndex.wxml','./pages/vod/group-help/tpl/group-activity/attention-dialog/_index.wxml','./pages/vod/group-help/tpl/group-activity/float-message/_index.wxml'];d_[x[0]]={}
d_[x[0]]["groupitem"]=function(e,s,r,gg){
var z=gz$gwx27_1()
var b=x[0]+':groupitem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/vod/components/count-down-list/_groupitem.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["attentionDialog"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':attentionDialog'
r.wxVkey=b
gg.f=$gdc(f_["./pages/vod/group-help/tpl/group-activity/attention-dialog/_coverIndex.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx27_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["attentionDialog"]=function(e,s,r,gg){
var z=gz$gwx27_3()
var b=x[2]+':attentionDialog'
r.wxVkey=b
gg.f=$gdc(f_["./pages/vod/group-help/tpl/group-activity/attention-dialog/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx27_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["floatMsg"]=function(e,s,r,gg){
var z=gz$gwx27_4()
var b=x[3]+':floatMsg'
r.wxVkey=b
gg.f=$gdc(f_["./pages/vod/group-help/tpl/group-activity/float-message/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx27_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/components/count-down-list/_groupitem.wxml'] = [$gwx27, './pages/vod/components/count-down-list/_groupitem.wxml'];else __wxAppCode__['pages/vod/components/count-down-list/_groupitem.wxml'] = $gwx27( './pages/vod/components/count-down-list/_groupitem.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/group-help/tpl/group-activity/attention-dialog/_coverIndex.wxml'] = [$gwx27, './pages/vod/group-help/tpl/group-activity/attention-dialog/_coverIndex.wxml'];else __wxAppCode__['pages/vod/group-help/tpl/group-activity/attention-dialog/_coverIndex.wxml'] = $gwx27( './pages/vod/group-help/tpl/group-activity/attention-dialog/_coverIndex.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/group-help/tpl/group-activity/attention-dialog/_index.wxml'] = [$gwx27, './pages/vod/group-help/tpl/group-activity/attention-dialog/_index.wxml'];else __wxAppCode__['pages/vod/group-help/tpl/group-activity/attention-dialog/_index.wxml'] = $gwx27( './pages/vod/group-help/tpl/group-activity/attention-dialog/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/group-help/tpl/group-activity/float-message/_index.wxml'] = [$gwx27, './pages/vod/group-help/tpl/group-activity/float-message/_index.wxml'];else __wxAppCode__['pages/vod/group-help/tpl/group-activity/float-message/_index.wxml'] = $gwx27( './pages/vod/group-help/tpl/group-activity/float-message/_index.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vod/detail/_count-down.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=function(e){return{hour:Math.floor(e/36e5),minutes:Math.floor(e/6e4%60),second:Math.floor(e/1e3%60)}},o=function(o,t){var n={day:0,hour:"00",minutes:"00",second:"00"},r=new Date(1e3*o).getTime()-(new Date).getTime(),i=!0;if(r>0){var u=e(r),s=u.hour,a=u.minutes,c=u.second,f=0;if(i=!1,t.isShowDay){s=s>24?23:s,f=Math.floor(r/864e5);var h=e(r-1e3*f*60*60*24);s=h.hour,a=h.minutes,c=h.second}n={day:f>0?f+"天":0,hour:s>99?99:s<10?"0"+s:s,minutes:a<10?"0"+a:a,second:c<10?"0"+c:c}}return{time:n,over:i}};module.exports=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return function r(){var i=o(e,n),u=i.time,s=i.over;t(u),s||setTimeout((function(){r()}),1e3)}(),this}}();
},{isPage:false,isComponent:false,currentFile:'pages/vod/detail/_count-down.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vod/group-help/constant/_status.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={GA_PAY_STATUS:{NOT:1,SUCCESS:2,FAIL:3,REFUND:4,ONGOING:5,REFUNDING:6},COOKIE:{RISK:"group_risk",NAME:"CSRF_AP"},GA_GROUP_OPT:{OPEN:"1",ASSISTANCE:"2"},GA_PAY_RESULTS:{1:"未支付",2:"支付成功",3:"支付失败",4:"已退款",5:"处理中",6:"退款中"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/vod/group-help/constant/_status.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vod/group-help/scripts/cookie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,r){if("string"!=typeof e)throw new TypeError("argument str must be a string");for(var i={},o=r||{},a=e.split(s),u=o.decode||n,p=0;p<a.length;p++){var f=a[p],m=f.indexOf("=");if(!(m<0)){var l=f.substr(0,m).trim(),d=f.substr(++m,f.length).trim();'"'==d[0]&&(d=d.slice(1,-1)),null==i[l]&&(i[l]=t(d,u))}}return i}function t(e,t){try{return t(e)}catch(t){return e}}var r,i=require("../../../../scripts/store"),o=(r=i)&&r.__esModule?r:{default:r},n=(getApp(),decodeURIComponent),a=encodeURIComponent,s=/; */,u=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/;module.exports.setParam=function(e,t){o.default.set(e,t)},module.exports.getParam=function(t,r){var i=o.default.get(t);return i&&r?(e(i)||{})[r]:i||void 0},module.exports.parse=e,module.exports.serialize=function(e,t,r){var i=r||{},o=i.encode||a;if("function"!=typeof o)throw new TypeError("option encode is invalid");if(!u.test(e))throw new TypeError("argument name is invalid");var n=o(t);if(n&&!u.test(n))throw new TypeError("argument val is invalid");var s=e+"="+n;if(null!=i.maxAge){var p=i.maxAge-0;if(isNaN(p))throw new Error("maxAge should be a Number");s+="; Max-Age="+Math.floor(p)}if(i.domain){if(!u.test(i.domain))throw new TypeError("option domain is invalid");s+="; Domain="+i.domain}if(i.path){if(!u.test(i.path))throw new TypeError("option path is invalid");s+="; Path="+i.path}if(i.expires){if("function"!=typeof i.expires.toUTCString)throw new TypeError("option expires is invalid");s+="; Expires="+i.expires.toUTCString()}if(i.httpOnly&&(s+="; HttpOnly"),i.secure&&(s+="; Secure"),i.sameSite)switch("string"==typeof i.sameSite?i.sameSite.toLowerCase():i.sameSite){case!0:s+="; SameSite=Strict";break;case"lax":s+="; SameSite=Lax";break;case"strict":s+="; SameSite=Strict";break;default:throw new TypeError("option sameSite is invalid")}return s}}();
},{isPage:false,isComponent:false,currentFile:'pages/vod/group-help/scripts/cookie.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vod/group-help/scripts/group-activity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},n=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],o=!0,r=!1,a=void 0;try{for(var i,d=e[Symbol.iterator]();!(o=(i=d.next()).done)&&(n.push(i.value),!t||n.length!==t);o=!0);}catch(e){r=!0,a=e}finally{try{!o&&d.return&&d.return()}finally{if(r)throw a}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=e(require("../../../../scripts/utils")),r=e(require("../constant/_status")),a=e(require("./cookie")),i=getApp(),d={pay:function(e,d,u,s,c){var l=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"0.01",y=arguments[6],f=arguments.length>7&&void 0!==arguments[7]?arguments[7]:"",p=arguments.length>8&&void 0!==arguments[8]?arguments[8]:"",h=e.notAutoCloseLoading||e.loading;h(!0),i.riskWrapper((function(e){var b=n(e,3),v=b[0],I=b[1],m=b[2],g={dealList:[{dealId:d||100116061,quantity:1,promotionId:0}],payMoney:l||"0.01",openid:i.$user.openId,channelId:i.channelId,uuid:i.$uuidV2,payChannel:3,version_name:i.config.version,ci:i.$location.city?i.$location.city.id:void 0,wxAppId:i.appId,bizInfo:JSON.stringify(u),deviceInfoByQQ:I,clientType:i.clientType||"",fingerprint:m,version:i.config.version,code:e.code,memberType:y};7===Number(y)&&(g.useDiscountCard=!0),f&&(g.movieId=f),p&&(g.movieName=p),i.$user.mobile&&(g.userPhone=i.$user.mobile),i.request().post("/trade/submitSellOrder.json").host("api").header("content-type","application/x-www-form-urlencoded").header({token:i.$user.token,openId:i.$user.openId,CODE:v.code,uuid:i.$uuidV2,cookie:a.default.getParam(r.default.COOKIE.RISK)}).query({userid:i.$user.userId,client:"iphone"}).send(g).ta().end().then((function(e){h(!1);var n={};e&&e.body&&e.body.success?(n=t({},JSON.parse(e.body.data.url),{success:function(t){s&&s(e.body.data.disOrderId,t,JSON.parse(o.default.safeGet(e,"body.data.bizData",{})))}}),wx.requestPayment(n)):c(e)})).catch((function(e){h(!1)}))})).catch((function(e){h(!1)}))},checkDealStatus:function(e,t){return function e(n){i.request().get("/order/payResult").host("purchase").header({uuid:i.$uuidV2,channelId:i.channelId}).query({order_id:n,channelId:i.channelId}).end().then((function(a){if(a&&a.body&&a.body.data&&5!=a.body.data.pay_status){if(t){var i=o.default.safeGet(a,"body.data.pay_status",5);t(i,r.default.GA_PAY_RESULTS[i])}return!0}a&&a.body&&a.body.data&&5==a.body.data.pay_status&&setTimeout(e.bind(null,n),500)})).catch((function(e){return!1}))}(e)},toast:function(e){e.hide?wx.hideToast():wx.showToast(t({mask:!0,duration:2e3,icon:"loading",title:"数据加载中..."},e))}};module.exports=d}();
},{isPage:false,isComponent:false,currentFile:'pages/vod/group-help/scripts/group-activity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vod/group-help/tpl/group-activity/attention-dialog/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function t(t,e){for(var n=0;n<e.length;n++){var a=e[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(t,a.key,a)}}return function(e,n,a){return n&&t(e.prototype,n),a&&t(e,a),e}}(),e=function(){function e(t,n){(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")})(this,e),this.app=t,this.page=n,this.initHideFunction()}return t(e,[{key:"initData",value:function(){return this.app.request().get("/user/subscribe").host("purchase").header({token:this.app.$user.token}).end().then((function(t){return t.body}))}},{key:"initHideFunction",value:function(){var t=this,e=function(e){var n=!1;e&&e.currentTarget&&e.currentTarget.dataset&&(n=e.currentTarget.dataset.to_attention),n&&t.page.stats("b_y6s08zyd")};if(this.page.hideAttentionDialog&&"function"==typeof this.page.hideAttentionDialog){var n=this.page.hideAttentionDialog,a=this;this.page.hideAttentionDialog=function(){for(var t=arguments.length,i=Array(t),o=0;o<t;o++)i[o]=arguments[o];return a.page.setData({showAttentionModal:!1},(function(){e(i[0]),a.callback&&a.callback.apply(a.page,a.args)})),n.apply(this,i)}}this.page.hideAttentionDialog=function(n){t.page.setData({showAttentionModal:!1},(function(){e(n),t.callback&&t.callback.apply(t.page,t.args)}))}}},{key:"showAttentionDialog",value:function(t){this.page.setData({showAttentionModal:!0,attentionMessage:t||""}),this.page.stats("b_4bwe2wa5"),this.app.set("showGroupAttentionDialogToday",!0,{expires:function(){var t=new Date,e=t.getTime();return t.setHours(0,0,0),(t.getTime()+864e5-e)/1e3}()})}},{key:"checkAttentionDialog",value:function(t,e){for(var n=arguments.length,a=Array(n>2?n-2:0),i=2;i<n;i++)a[i-2]=arguments[i];this.callback=t,this.args=a,t.apply(this.page,a)}}]),e}();exports.default=e}();
},{isPage:false,isComponent:false,currentFile:'pages/vod/group-help/tpl/group-activity/attention-dialog/_index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vod/group-help/tpl/group-activity/float-message/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function t(t,a){for(var e=0;e<a.length;e++){var n=a[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}return function(a,e,n){return e&&t(a.prototype,e),n&&t(a,n),a}}(),a=function(){function a(t,e,n){(function(t,a){if(!(t instanceof a))throw new TypeError("Cannot call a class as a function")})(this,a),this.app=t,this.activity_id=n,this.page=e,this.initData()}return t(a,[{key:"initData",value:function(){var t=this;this.app.request().get("/activity/activitybroadcast").host("purchase").query({activity_id:this.activity_id,channelId:this.app.channelId}).end().then((function(t){return t.body})).then((function(a){0===a.ret&&(t.msgDatas=a.data||[],t.msgDatas.length>0&&t.startRandomMsg())})).catch((function(t){console.log(t)}))}},{key:"startRandomMsg",value:function(){var t=this,a=this.msgDatas;if(a&&0!==a.length){var e=Math.floor(Math.random()*a.length),n=a.splice(e,1),i=+new Date;n[0].endTime=i+2400,n[0].key=n[0].text+"_"+Math.random();var r=(this.page.data.floatMsgArr||[]).filter((function(t){return t.endTime>=i}));r.push(n[0]),this.page.setData({floatMsgArr:r},(function(){t.msgDatas=a,setTimeout((function(){t.startRandomMsg()}),400+1800*Math.random())}))}else this.initData()}}]),a}();exports.default=a}();
},{isPage:false,isComponent:false,currentFile:'pages/vod/group-help/tpl/group-activity/float-message/_index.js'});$gwx27_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_0 || [];
function gz$gwx27_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSwipe']])
Z([[7],[3,'showSwipePane']])
Z([[7],[3,'groupArray']])
Z([3,'group_id'])
Z([[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'isCover',[1,false]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'groupitem'])
Z([3,'item'])
Z(z[2])
Z(z[3])
Z([[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'isCover',[1,true]]],[[8],'hasBorder',[[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'groupArray']],[3,'length']],[1,1]]]]],[[8],'index',[[7],[3,'index']]]])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_0=true;
var x=['./pages/vod/components/count-down-list/_index.wxml','_groupitem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_0_1()
var cF=e_[x[0]].i
_ai(cF,x[1],e_,x[0],1,1)
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
var oP=_oz(z,5,aL,lK,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,4,aL,lK,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],1,267)
return tM
}
cI.wxXCkey=2
_2z(z,2,oJ,e,s,gg,cI,'item','index','group_id')
}
oH.wxXCkey=1
}
else{hG.wxVkey=2
var fS=_v()
_(hG,fS)
var cT=function(oV,hU,cW,gg){
var lY=_v()
_(cW,lY)
var aZ=_oz(z,10,oV,hU,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,9,oV,hU,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,484)
return cW
}
fS.wxXCkey=2
_2z(z,7,cT,e,s,gg,fS,'item','index','group_id')
}
hG.wxXCkey=1
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/components/count-down-list/_index.wxml'] = [$gwx27_XC_0, './pages/vod/components/count-down-list/_index.wxml'];else __wxAppCode__['pages/vod/components/count-down-list/_index.wxml'] = $gwx27_XC_0( './pages/vod/components/count-down-list/_index.wxml' );
	;__wxRoute = "pages/vod/components/count-down-list/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vod/components/count-down-list/_index.js";define("pages/vod/components/count-down-list/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../scripts/countdown"),i=(e=t)&&e.__esModule?e:{default:e};Component({options:{},properties:{groupList:{type:Array,value:[],observer:"_groupListChange"},movieId:{type:String,value:"",observer:"_movieIdChange"},showSwipe:{type:Boolean,value:!0,observer:"_showSwipeChange"},activityEndTime:{type:Number,value:0,observer:"_activityEndTimeChange"}},detached:function(){this.clearCountDown(!0)},methods:{clearCountDown:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";i.default.clear("guList"+this.data.showSwipe),e&&this.setData({showSwipePane:!1})},_activityEndTimeChange:function(e){this.activityEndTime=e},_groupListChange:function(e){var t=this;this.clearCountDown(!0),this.setData({groupArray:e},(function(){"string"!=typeof e&&e.length>0&&t.initGroupTimer()}))},_showSwipeChange:function(e){this.setData({showSwipe:e})},_movieIdChange:function(e){this.setData({movieId:e})},onTapNavi:function(e){this.triggerEvent("jump",e)},initGroupTimer:function(){var e=this,t=this.data.groupArray;if(t&&0!==t.length){this.setData({showSwipePane:!0});var n=(new Date).getTime();t.map((function(t){var i=e.activityEndTime?Math.min(e.activityEndTime,t.group_end_time):t.group_end_time;return t.endTimeDiff=1e3*i-n,t.isSelf=String(getApp().$user.userId)===String(t.chief_id),void 0===getApp().$user.userId&&(t.isSelf=!1),t})),i.default.init("guList"+this.data.showSwipe,t,["endTimeDiff"],(function(t){e.setData({groupArray:t.map((function(e){var t=e.endTimeDiff_cd,i=t.hour,n=t.minutes,a=t.second,o=t.millSecond;return e.endTimeStr=i+":"+n+":"+a+":"+o,e}))})}),!0,100)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/vod/components/count-down-list/_index.js'});require("pages/vod/components/count-down-list/_index.js");$gwx27_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_1 || [];
function gz$gwx27_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'thirdPartFlow']],[[7],[3,'thirdPartUser']]])
Z([a,[3,'third-part-user '],[[2,'&&'],[[2,'==='],[[7],[3,'path']],[1,'detail']],[1,'jc-sb']]])
Z([3,'left'])
Z([a,[3,'user-info '],[[2,'&&'],[[2,'==='],[[7],[3,'path']],[1,'detail']],[1,'jc-fs']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'thirdPartUser']],[3,'userType']],[[6],[[7],[3,'thirdPartUser']],[3,'userTypeUrl']]],[[7],[3,'isShowImg']]])
Z([[6],[[7],[3,'thirdPartUser']],[3,'copyRightUrl']])
Z([3,'third-part-text'])
Z([[7],[3,'thirdPartyText']])
Z([[2,'==='],[[7],[3,'path']],[1,'group-help']])
Z([[2,'==='],[[7],[3,'path']],[1,'detail']])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_1=true;
var x=['./pages/vod/components/third-part-user/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_1_1()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',1,e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',2,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',3,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,4,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,5,e,s,gg)){o0.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
_(f7,c8)
var cAB=_n('view')
_rz(z,cAB,'class',6,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,7,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,8,e,s,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(f7,cAB)
_(x5,f7)
var o6=_v()
_(x5,o6)
if(_oz(z,9,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
_(o4,x5)
}
o4.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/components/third-part-user/_index.wxml'] = [$gwx27_XC_1, './pages/vod/components/third-part-user/_index.wxml'];else __wxAppCode__['pages/vod/components/third-part-user/_index.wxml'] = $gwx27_XC_1( './pages/vod/components/third-part-user/_index.wxml' );
	;__wxRoute = "pages/vod/components/third-part-user/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vod/components/third-part-user/_index.js";define("pages/vod/components/third-part-user/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=t(require("../../../../scripts/utils")),i=t(require("../../../../scripts/config")),a=getApp();a.MovieComponent({behaviors:[],properties:{thirdPartFlow:{type:Object,value:{}},thirdPartUser:{type:Object,value:{}},thirdPartyText:{type:String,value:""},path:{type:String,value:""},isShowImg:{type:Boolean,value:!0},movieId:{type:Number,value:0},hasGroup:{type:Boolean,value:!1}},data:{},lifetimes:{attached:function(){var t=this.data.thirdPartUser.memberType;this.stats("view","b_movie_0moll8qb_mv",{custom:{AMcardStatus:t}},"c_movie_r161smkv")},moved:function(){},detached:function(){}},attached:function(){},ready:function(){},pageLifetimes:{show:function(){},hide:function(){},resize:function(){}},methods:{imgLoad:function(t){var e=t.detail,i=e.width,a=e.height;i&&a&&this.setData({isShowImg:!0})},imgError:function(t){"error"===t.type&&this.setData({isShowImg:!1})},toggleAccount:function(){var t=this.data,e=t.thirdPartFlow.chBindLimit,i=void 0===e?20:e,a=t.thirdPartUser,o=a.chBindTimes,r=void 0===o?0:o,s=a.memberType,n=t.hasGroup;this.stats("b_movie_0moll8qb_mc",{custom:{AMcardStatus:s}},"c_movie_r161smkv");var u=r>=i;if(u||n){var c=u?"您今天换绑次数已超，请明天再试":"拼团中不支持切换账号";this.toast(c)}else this.goToAuth()},goToAuth:function(){var t=i.default.host.asgardredirect+"/asgard/callback?movieId="+this.data.movieId+"&channelId="+a.channelId+"&token="+e.default.safeGet(a,"$user.token","")+"&from=wxapp";t="https://film.qq.com/h5/vplus/oauth/index.html?channelid=maoyan&actType=2&type=wx&ru="+encodeURIComponent(t),a.goto(t,!0)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/vod/components/third-part-user/_index.js'});require("pages/vod/components/third-part-user/_index.js");$gwx27_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_2 || [];
function gz$gwx27_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'playInfo']])
Z([3,'page'])
Z([3,'controlsToggle'])
Z([3,'endedEvent'])
Z([3,'errorEvent'])
Z([3,'onScreenChange'])
Z([3,'pauseEvent'])
Z([3,'playEvent'])
Z([3,'timeupdate'])
Z([3,'scroll-view-stats'])
Z([[2,'!'],[[7],[3,'purchasedEnd']]])
Z([a,[3,'”'],[1,false],[3,'”']])
Z([a,[3,'{ movie_id: '],[[6],[[7],[3,'playInfo']],[3,'movieId']],[3,'}']])
Z([3,'b_movie_xe0fu3vy_mv'])
Z([3,'previewVideo'])
Z([[6],[[7],[3,'onPlayOption']],[3,'img']])
Z(z[10])
Z([[6],[[7],[3,'onPlayOption']],[3,'url']])
Z([3,'width:100%;z-index:0'])
Z([[2,'&&'],[[2,'!'],[[2,'||'],[[2,'&&'],[[7],[3,'isElephant']],[[7],[3,'showPurchasShade']]],[[7],[3,'inMaoyanFreePlayAll']]]],[[7],[3,'isShowTrySee']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'onPlayOption']],[3,'freeTime']],[1,0]],[[2,'!'],[[7],[3,'available']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isPlayed']],[[2,'!'],[[7],[3,'isPlaying']]]],[[2,'!'],[[7],[3,'showPurchasShade']]]],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'ifFreeWatch']],[1,0]]],[[2,'!'],[[7],[3,'inMaoyanFreePlayAll']]]])
Z([3,'play-end-shade'])
Z([a,[3,'height: '],[[2,'+'],[[7],[3,'videoHeight']],[1,50]],[3,'px']])
Z([[2,'||'],[[2,'!'],[[7],[3,'isElephant']]],[[2,'&&'],[[7],[3,'isElephant']],[[2,'!'],[[7],[3,'ios']]]]])
Z(z[17])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isElephant']],[[7],[3,'ios']]],[[2,'!'],[[7],[3,'inMaoyanFreePlayAll']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showPurchasShade']],[[2,'!'],[[7],[3,'isElephant']]]],[[2,'!'],[[7],[3,'isSenyu']]]])
Z([[2,'!'],[[7],[3,'isNoButton']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isPlayed']],[[2,'!'],[[7],[3,'isPlaying']]]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'viewMethod']],[1,1]],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'viewMethod']],[1,3]]]])
Z([[7],[3,'isIqiyi']])
Z([3,'height:100%'])
Z([3,'preview-intro'])
Z([3,'goToMovieDetail'])
Z([3,'movie-intro-desc scroll-view-stats'])
Z([a,[3,'{movie_id: '],z[12][2],[3,' }']])
Z([3,'b_movie_89b1vp8h_mv'])
Z([3,'icon-name-wrap'])
Z([[7],[3,'icon']])
Z([[7],[3,'tenvideoPlayTime']])
Z([[2,'>'],[[6],[[7],[3,'tenvideoPlayTime']],[3,'day']],[1,0]])
Z([3,'vod-movie-desc'])
Z([[2,'==='],[[6],[[7],[3,'playInfo']],[3,'ifSingleBroadcast']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'playInfo']],[3,'tag']],[[6],[[6],[[7],[3,'playInfo']],[3,'tag']],[3,'tagList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'playInfo']],[3,'tag']],[3,'tagList']],[3,'length']],[1,0]]])
Z([[6],[[6],[[6],[[7],[3,'playInfo']],[3,'tag']],[3,'tagList']],[1,0]])
Z([[6],[[6],[[6],[[7],[3,'playInfo']],[3,'tag']],[3,'tagList']],[1,1]])
Z([[6],[[6],[[6],[[7],[3,'playInfo']],[3,'tag']],[3,'tagList']],[1,2]])
Z([[6],[[7],[3,'playInfo']],[3,'mark']])
Z([[6],[[7],[3,'onPlayOption']],[3,'count']])
Z([[6],[[7],[3,'playInfo']],[3,'briefInfo']])
Z([3,'checkDescContent'])
Z([a,[3,'movie-desc-content '],[[2,'?:'],[[7],[3,'spreadMovieDescWrap']],[1,'spread-wrap'],[1,'']],[3,' scroll-view-stats']])
Z([a,z[35][1],z[12][2],z[35][3]])
Z([3,'b_movie_3sm7lx0t_mv'])
Z([[7],[3,'showSpreadText']])
Z([[2,'&&'],[[6],[[7],[3,'playInfo']],[3,'briefInfo']],[[2,'!'],[[6],[[6],[[7],[3,'coupon']],[3,'giftPacket']],[3,'headImgUrl']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'coupon']],[[6],[[7],[3,'coupon']],[3,'giftPacket']]],[[6],[[6],[[7],[3,'coupon']],[3,'giftPacket']],[3,'headImgUrl']]])
Z([[2,'==='],[[6],[[7],[3,'playInfo']],[3,'movieType']],[1,1]])
Z([[7],[3,'partsArr']])
Z([3,'index'])
Z([3,'handleChoosePart'])
Z([a,[3,'part '],[[6],[[7],[3,'item']],[3,'status']],z[51][3]])
Z([[7],[3,'item']])
Z([[9],[[8],'movie_id',[[6],[[7],[3,'playInfo']],[3,'movieId']]],[[8],'custom',[[8],'anthology',[[2,'+'],[[7],[3,'index']],[1,1]]]]])
Z([3,'b_movie_nxoubrz9_mv'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'ifFreeWatch']],[1,0]],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'available']]],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'viewMethod']],[1,2]]],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'viewMethod']],[1,0]]]])
Z([3,'operation-wrap'])
Z([[2,'!'],[[7],[3,'isInGroup']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'viewMethod']],[1,1]],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'viewMethod']],[1,3]]])
Z([[2,'==='],[[6],[[7],[3,'playInfo']],[3,'ifFreeWatch']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'thirdPartFlow']],[[7],[3,'singleButton']]],[[2,'!'],[[7],[3,'thirdPartUser']]]])
Z([[7],[3,'isPurchased']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isElephant']]],[[2,'!'],[[7],[3,'isSenyu']]]],[[2,'||'],[[2,'&&'],[[7],[3,'activeGiftInfo']],[[2,'==='],[[6],[[7],[3,'activeGiftInfo']],[3,'activeStatus']],[1,2]]],[[2,'!'],[[7],[3,'activeGiftInfo']]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isElephant']]],[[2,'!'],[[7],[3,'isSenyu']]]],[[7],[3,'activeGiftInfo']]],[[2,'==='],[[6],[[7],[3,'activeGiftInfo']],[3,'activeStatus']],[1,1]]])
Z([[2,'&&'],[[7],[3,'buyButton']],[[2,'!'],[[7],[3,'groupButton']]]])
Z([3,'rBuyMovie'])
Z(z[9])
Z([[2,'?:'],[[7],[3,'isTenVideo']],[1,'tenVideo'],[1,'']])
Z([3,'btn-alone'])
Z([a,z[35][1],z[12][2],z[12][3]])
Z([3,'b_movie_lh3w9200_mv'])
Z([[2,'&&'],[[7],[3,'buyButton']],[[6],[[7],[3,'buyButton']],[3,'availableCoupon']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'buyButton']]],[[7],[3,'groupButton']]])
Z([3,'rBuyGroup'])
Z([3,'vbb-buy-extras scroll-view-stats'])
Z(z[77])
Z([a,z[35][1],z[12][2],z[12][3]])
Z([3,'b_movie_l3oz3s2h_mv'])
Z([[2,'>'],[[6],[[7],[3,'groupButton']],[3,'pay_money']],[1,0]])
Z([[2,'&&'],[[7],[3,'groupButton']],[[7],[3,'buyButton']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isInGroup']]],[[7],[3,'buyButton']]])
Z(z[88])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isElephant']]],[[2,'!'],[[7],[3,'isSenyu']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'groupButton']]],[[2,'!'],[[7],[3,'buyButton']]]],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'playInfo']],[3,'movieType']],[1,0]],[[2,'==='],[[6],[[6],[[7],[3,'playInfo']],[3,'preview']],[3,'time']],[1,0]]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isInGroup']],[[7],[3,'isPurchased']]],[[2,'!'],[[7],[3,'isElephant']]]],[[2,'!'],[[7],[3,'isSenyu']]]])
Z([[2,'&&'],[[7],[3,'isInGroup']],[[2,'!'],[[7],[3,'showPurchasShade']]]])
Z([[8],'countDownData',[[7],[3,'countDownData']]])
Z([3,'count-down'])
Z([[2,'&&'],[[7],[3,'thirdPartFlow']],[[7],[3,'thirdPartUser']]])
Z([[7],[3,'hasGroup']])
Z(z[12][2])
Z([3,'detail'])
Z([[7],[3,'thirdPartFlow']])
Z([[7],[3,'thirdPartUser']])
Z([[2,'||'],[[7],[3,'thirdPartyText']],[1,'']])
Z([[2,'&&'],[[7],[3,'coupon']],[[6],[[7],[3,'coupon']],[3,'giftPacket']]])
Z([3,'toggleGiftDetail'])
Z([a,[3,'gift-detail '],[[2,'&&'],[[2,'&&'],[[7],[3,'isInGroup']],[[2,'!'],[[7],[3,'showPurchasShade']]]],[1,'no-margin']],z[51][3]])
Z([a,z[35][1],z[12][2],z[12][3]])
Z([3,'b_movie_r5l3n0ko_mv'])
Z([[7],[3,'available']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'coupon']],[[6],[[7],[3,'coupon']],[3,'giftPacket']]],[[7],[3,'toggleGiftDetail']]])
Z([[7],[3,'secondTitle']])
Z([[2,'&&'],[[6],[[7],[3,'gotPrizeInfo']],[3,'gotEntityPrize']],[[2,'!=='],[[6],[[7],[3,'trafficInfo']],[3,'status']],[1,1]]])
Z([3,'gotoAddress'])
Z([a,[3,'right '],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'secondLine2']],[3,'jumperUrl']]],[1,'col666']],z[51][3]])
Z([[9],[[8],'movie_id',[[6],[[7],[3,'playInfo']],[3,'movieId']]],[[8],'custom',[[8],'url',[[2,'||'],[[6],[[7],[3,'secondLine2']],[3,'jumperUrl']],[1,'']]]]])
Z([3,'b_movie_csgib0yd_mv'])
Z([[6],[[7],[3,'secondLine2']],[3,'jumperUrl']])
Z([[7],[3,'showOtherGroupPane']])
Z([3,'other-groups scroll-view-stats'])
Z([a,z[35][1],z[12][2],z[12][3]])
Z([3,'b_movie_vxdxznjf_mv'])
Z([[2,'&&'],[[6],[[7],[3,'groupButton']],[3,'group_list']],[[2,'>'],[[6],[[6],[[7],[3,'groupButton']],[3,'group_list']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'groupButton']],[3,'activity_end_time']])
Z([3,'onTapNavi2'])
Z([[6],[[7],[3,'groupButton']],[3,'group_list']])
Z([3,'cdSwipe'])
Z(z[12][2])
Z([1,true])
Z([[6],[[7],[3,'banner']],[3,'imgUrl']])
Z([[2,'&&'],[[7],[3,'relateMovies']],[[2,'>'],[[6],[[7],[3,'relateMovies']],[3,'length']],[1,0]]])
Z([3,'onScrollView'])
Z([3,'main'])
Z(z[129])
Z(z[129])
Z(z[129])
Z(z[11][2])
Z([3,'v'])
Z([[7],[3,'relateMovies']])
Z(z[59])
Z([3,'goToVod'])
Z([a,[3,'item scroll-view-stats '],[[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'relateMovies']],[3,'length']],[1,1]],[[2,'<='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'relateMovies']],[3,'length']],[1,1]]]],[1,'margin']]])
Z([[7],[3,'v']])
Z([[9],[[8],'related_id',[[6],[[7],[3,'v']],[3,'movieId']]],[[8],'movie_id',[[6],[[7],[3,'options']],[3,'movieId']]]])
Z([3,'b_movie_3hw5vfcy_mv'])
Z([3,'relateMovItem'])
Z([3,'poster-wrap'])
Z([[2,'==='],[[6],[[7],[3,'v']],[3,'ifSingleBroadcast']],[1,1]])
Z([[6],[[7],[3,'v']],[3,'score']])
Z([[2,'==='],[[6],[[7],[3,'v']],[3,'movieType']],[1,1]])
Z([3,'preview-list-wrapper'])
Z([[2,'&&'],[[7],[3,'videos']],[[2,'>'],[[6],[[7],[3,'videos']],[3,'length']],[1,0]]])
Z(z[152])
Z(z[132])
Z([3,'scroll-wrapper'])
Z([3,'item'])
Z([[7],[3,'videos']])
Z(z[59])
Z([3,'goToTrailer'])
Z([3,'li-view scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[9],[[8],'movie_id',[[6],[[7],[3,'playInfo']],[3,'movieId']]],[[8],'productid',[[6],[[7],[3,'item']],[3,'id']]]])
Z([3,'b_movie_b08ktay9_mv'])
Z([3,'img-view'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,103]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,102]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'ultimate']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'ultimate']],[3,'imgList']]]]],[[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'ultimate']],[3,'imgList']],[3,'length']]]]],[[2,'>'],[[6],[[6],[[7],[3,'ultimate']],[3,'imgList']],[3,'length']],[1,0]]])
Z([[7],[3,'emptyStatus']])
Z([[7],[3,'isShowDialog']])
Z([3,'hideOtherGroupDialog'])
Z([3,'dialog-wrapper'])
Z([3,'doNothing'])
Z([3,'dialog-content'])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[12][2])
Z(z[11][2])
Z([[2,'>='],[[6],[[6],[[7],[3,'groupButton']],[3,'group_list']],[3,'length']],[1,5]])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'external-pop-slider'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_2=true;
var x=['./pages/vod/detail/index.wxml','../../../tpl/count-down.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_2_1()
var tEB=e_[x[0]].i
var eFB=e_[x[0]].j
_ai(tEB,x[1],e_,x[0],1,1)
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',1,e,s,gg)
var fKB=_mz(z,'video',['bindcontrolstoggle',2,'bindended',1,'binderror',2,'bindfullscreenchange',3,'bindpause',4,'bindplay',5,'bindtimeupdate',6,'class',7,'controls',8,'customCache',9,'data-val_lab',10,'data-view_bid',11,'id',12,'poster',13,'showCenterPlayBtn',14,'src',15,'style',16],[],e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,19,e,s,gg)){cLB.wxVkey=1
var oPB=_v()
_(cLB,oPB)
if(_oz(z,20,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,21,e,s,gg)){hMB.wxVkey=1
var lQB=_mz(z,'cover-view',['class',22,'style',1],[],e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,24,e,s,gg)){aRB.wxVkey=1
var eTB=_v()
_(aRB,eTB)
if(_oz(z,25,e,s,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,26,e,s,gg)){tSB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
_(hMB,lQB)
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,27,e,s,gg)){oNB.wxVkey=1
var bUB=_v()
_(oNB,bUB)
if(_oz(z,28,e,s,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
}
var cOB=_v()
_(fKB,cOB)
if(_oz(z,29,e,s,gg)){cOB.wxVkey=1
var oVB=_v()
_(cOB,oVB)
if(_oz(z,30,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
_(oJB,fKB)
var xWB=_mz(z,'scroll-view',['scrollY',-1,'style',31],[],e,s,gg)
var a6B=_n('view')
_rz(z,a6B,'class',32,e,s,gg)
var xAC=_mz(z,'view',['bindtap',33,'class',1,'data-val_lab',2,'data-view_bid',3],[],e,s,gg)
var oBC=_n('view')
_rz(z,oBC,'class',37,e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,38,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,39,e,s,gg)){cDC.wxVkey=1
var hEC=_v()
_(cDC,hEC)
if(_oz(z,40,e,s,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
}
fCC.wxXCkey=1
cDC.wxXCkey=1
_(xAC,oBC)
var oFC=_n('view')
_rz(z,oFC,'class',41,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,42,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,43,e,s,gg)){oHC.wxVkey=1
var tKC=_v()
_(oHC,tKC)
if(_oz(z,44,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(oHC,eLC)
if(_oz(z,45,e,s,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(oHC,bMC)
if(_oz(z,46,e,s,gg)){bMC.wxVkey=1
}
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
}
var lIC=_v()
_(oFC,lIC)
if(_oz(z,47,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oFC,aJC)
if(_oz(z,48,e,s,gg)){aJC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
_(xAC,oFC)
_(a6B,xAC)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,49,e,s,gg)){t7B.wxVkey=1
var oNC=_mz(z,'view',['bind:tap',50,'class',1,'data-val_lab',2,'data-view_bid',3],[],e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,54,e,s,gg)){xOC.wxVkey=1
}
xOC.wxXCkey=1
_(t7B,oNC)
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,55,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(a6B,b9B)
if(_oz(z,56,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(a6B,o0B)
if(_oz(z,57,e,s,gg)){o0B.wxVkey=1
var oPC=_v()
_(o0B,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_mz(z,'view',['bind:tap',60,'class',1,'data-partInfo',2,'data-val_lab',3,'data-view_bid',4],[],hSC,cRC,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,65,hSC,cRC,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
_(oTC,oVC)
return oTC
}
oPC.wxXCkey=2
_2z(z,58,fQC,e,s,gg,oPC,'item','index','index')
}
t7B.wxXCkey=1
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
_(xWB,a6B)
var aXC=_n('view')
_rz(z,aXC,'class',66,e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,67,e,s,gg)){tYC.wxVkey=1
var eZC=_v()
_(tYC,eZC)
if(_oz(z,68,e,s,gg)){eZC.wxVkey=1
}
else if(_oz(z,69,e,s,gg)){eZC.wxVkey=2
var b1C=_n('view')
var o2C=_v()
_(b1C,o2C)
if(_oz(z,70,e,s,gg)){o2C.wxVkey=1
}
else if(_oz(z,71,e,s,gg)){o2C.wxVkey=2
var x3C=_v()
_(o2C,x3C)
if(_oz(z,72,e,s,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,73,e,s,gg)){o4C.wxVkey=1
}
x3C.wxXCkey=1
o4C.wxXCkey=1
}
else{o2C.wxVkey=3
var f5C=_n('view')
var c6C=_v()
_(f5C,c6C)
if(_oz(z,74,e,s,gg)){c6C.wxVkey=1
var c9C=_mz(z,'view',['catchtap',75,'class',1,'data-source',2,'data-type',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,81,e,s,gg)){o0C.wxVkey=1
}
o0C.wxXCkey=1
_(c6C,c9C)
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,82,e,s,gg)){h7C.wxVkey=1
var lAD=_mz(z,'view',['catchtap',83,'class',1,'data-source',2,'data-val_lab',3,'data-view_bid',4],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,88,e,s,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
_(h7C,lAD)
}
var o8C=_v()
_(f5C,o8C)
if(_oz(z,89,e,s,gg)){o8C.wxVkey=1
var tCD=_v()
_(o8C,tCD)
if(_oz(z,90,e,s,gg)){tCD.wxVkey=1
var eDD=_n('view')
var bED=_v()
_(eDD,bED)
if(_oz(z,91,e,s,gg)){bED.wxVkey=1
}
else{bED.wxVkey=2
var oFD=_v()
_(bED,oFD)
if(_oz(z,92,e,s,gg)){oFD.wxVkey=1
}
oFD.wxXCkey=1
}
bED.wxXCkey=1
_(tCD,eDD)
}
tCD.wxXCkey=1
}
else if(_oz(z,93,e,s,gg)){o8C.wxVkey=2
}
c6C.wxXCkey=1
h7C.wxXCkey=1
o8C.wxXCkey=1
_(o2C,f5C)
}
o2C.wxXCkey=1
_(eZC,b1C)
}
eZC.wxXCkey=1
}
else if(_oz(z,94,e,s,gg)){tYC.wxVkey=2
}
tYC.wxXCkey=1
_(xWB,aXC)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,95,e,s,gg)){oXB.wxVkey=1
var xGD=_v()
_(oXB,xGD)
var oHD=_oz(z,97,e,s,gg)
var fID=_gd(x[0],oHD,e_,d_)
if(fID){
var cJD=_1z(z,96,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[0],1,19329)
}
var fYB=_v()
_(xWB,fYB)
if(_oz(z,98,e,s,gg)){fYB.wxVkey=1
var hKD=_mz(z,'thirdPartUser',['hasGroup',99,'movieId',1,'path',2,'thirdPartFlow',3,'thirdPartUser',4,'thirdPartyText',5],[],e,s,gg)
_(fYB,hKD)
}
var cZB=_v()
_(xWB,cZB)
if(_oz(z,105,e,s,gg)){cZB.wxVkey=1
var oLD=_mz(z,'view',['bindtap',106,'class',1,'data-val_lab',2,'data-view_bid',3],[],e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,110,e,s,gg)){cMD.wxVkey=1
}
cMD.wxXCkey=1
_(cZB,oLD)
}
var h1B=_v()
_(xWB,h1B)
if(_oz(z,111,e,s,gg)){h1B.wxVkey=1
var oND=_v()
_(h1B,oND)
if(_oz(z,112,e,s,gg)){oND.wxVkey=1
var lOD=_v()
_(oND,lOD)
if(_oz(z,113,e,s,gg)){lOD.wxVkey=1
var aPD=_mz(z,'view',['bindtap',114,'class',1,'data-val_lab',2,'data-view_bid',3],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,118,e,s,gg)){tQD.wxVkey=1
}
tQD.wxXCkey=1
_(lOD,aPD)
}
lOD.wxXCkey=1
}
oND.wxXCkey=1
}
var o2B=_v()
_(xWB,o2B)
if(_oz(z,119,e,s,gg)){o2B.wxVkey=1
var eRD=_mz(z,'view',['class',120,'data-val_lab',1,'data-view_bid',2],[],e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,123,e,s,gg)){bSD.wxVkey=1
}
var oTD=_mz(z,'countdown',['activityEndTime',124,'bindjump',1,'groupList',2,'id',3,'movieId',4,'showSwipe',5],[],e,s,gg)
_(eRD,oTD)
bSD.wxXCkey=1
_(o2B,eRD)
}
var c3B=_v()
_(xWB,c3B)
if(_oz(z,130,e,s,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(xWB,o4B)
if(_oz(z,131,e,s,gg)){o4B.wxVkey=1
var xUD=_mz(z,'scroll-view',['bindscroll',132,'class',1,'enableFlex',2,'scrollLeft',3,'scrollX',4,'scrollY',5],[],e,s,gg)
var oVD=_v()
_(xUD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_mz(z,'view',['catchtap',141,'class',1,'data-info',2,'data-val_lab',3,'data-view_bid',4,'id',5],[],hYD,cXD,gg)
var l3D=_n('view')
_rz(z,l3D,'class',147,hYD,cXD,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,148,hYD,cXD,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,149,hYD,cXD,gg)){t5D.wxVkey=1
var e6D=_v()
_(t5D,e6D)
if(_oz(z,150,hYD,cXD,gg)){e6D.wxVkey=1
}
e6D.wxXCkey=1
}
a4D.wxXCkey=1
t5D.wxXCkey=1
_(o2D,l3D)
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,139,fWD,e,s,gg,oVD,'v','index','index')
_(o4B,xUD)
}
var b7D=_n('view')
_rz(z,b7D,'class',151,e,s,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,152,e,s,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,153,e,s,gg)){x9D.wxVkey=1
var o0D=_mz(z,'scroll-view',['scrollX',-1,'bindscroll',154,'class',1],[],e,s,gg)
var fAE=_v()
_(o0D,fAE)
var cBE=function(oDE,hCE,cEE,gg){
var lGE=_mz(z,'view',['catchtap',159,'class',1,'data-id',2,'data-val_lab',3,'data-view_bid',4],[],oDE,hCE,gg)
var aHE=_n('view')
_rz(z,aHE,'class',164,oDE,hCE,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,165,oDE,hCE,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(aHE,eJE)
if(_oz(z,166,oDE,hCE,gg)){eJE.wxVkey=1
}
tIE.wxXCkey=1
eJE.wxXCkey=1
_(lGE,aHE)
_(cEE,lGE)
return cEE
}
fAE.wxXCkey=2
_2z(z,157,cBE,e,s,gg,fAE,'item','index','index')
_(x9D,o0D)
}
o8D.wxXCkey=1
x9D.wxXCkey=1
_(xWB,b7D)
var l5B=_v()
_(xWB,l5B)
if(_oz(z,167,e,s,gg)){l5B.wxVkey=1
}
oXB.wxXCkey=1
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
h1B.wxXCkey=1
o2B.wxXCkey=1
o2B.wxXCkey=3
c3B.wxXCkey=1
o4B.wxXCkey=1
l5B.wxXCkey=1
_(oJB,xWB)
_(bGB,oJB)
}
else{bGB.wxVkey=2
var bKE=_v()
_(bGB,bKE)
if(_oz(z,168,e,s,gg)){bKE.wxVkey=1
}
bKE.wxXCkey=1
}
var oHB=_v()
_(r,oHB)
if(_oz(z,169,e,s,gg)){oHB.wxVkey=1
var oLE=_mz(z,'cover-view',['bindtap',170,'class',1],[],e,s,gg)
var xME=_mz(z,'cover-view',['catchtap',172,'class',1],[],e,s,gg)
var fOE=_mz(z,'countdown',['activityEndTime',174,'bindjump',1,'groupList',2,'movieId',3,'showSwipe',4],[],e,s,gg)
_(xME,fOE)
var oNE=_v()
_(xME,oNE)
if(_oz(z,179,e,s,gg)){oNE.wxVkey=1
}
oNE.wxXCkey=1
_(oLE,xME)
_(oHB,oLE)
}
var xIB=_v()
_(r,xIB)
if(_oz(z,180,e,s,gg)){xIB.wxVkey=1
var cPE=_mz(z,'yoda-slider',['bind:sliderEvent',181,'externalPopSlider',1,'id',2,'title',3],[],e,s,gg)
_(xIB,cPE)
}
_ic(x[2],e_,x[0],e,s,r,gg);
bGB.wxXCkey=1
bGB.wxXCkey=3
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
xIB.wxXCkey=3
tEB.pop()
eFB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/detail/index.wxml'] = [$gwx27_XC_2, './pages/vod/detail/index.wxml'];else __wxAppCode__['pages/vod/detail/index.wxml'] = $gwx27_XC_2( './pages/vod/detail/index.wxml' );
	;__wxRoute = "pages/vod/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vod/detail/index.js";define("pages/vod/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function i(e){if(Array.isArray(e)){for(var t=0,i=Array(e.length);t<e.length;t++)i[t]=e[t];return i}return Array.from(e)}var a,o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},n=e(require("../../../scripts/utils")),s=e(require("./_count-down")),r=e(require("../../../scripts/countdown")),l=e(require("../../../scripts/config")),d=require("../../../scripts/videoCount"),c="https://p0.meituan.net/scarlett/22b7bf86dba11b4d78fc76c05d963515490.png",u="https://p0.meituan.net/scarlett/89aedec9814f96f508b7c1f7fbd297a07155.gif",h=getApp();h.MoviePage((t(a={data:{limit:10,isInGroup:!1,isPurchased:!1,statImg:h.img(u,24,24),videoHeight:180,isPlaying:!1,showPurchasShade:!1,isPlayed:!1,direction:"vertical",isAutoPlay:!0,toggleGiftDetail:!1,showSpreadText:!1,spreadMovieDescWrap:!1,iconVisible:"hidden",isElephant:!1,isShowTrySee:!1,onPlayOption:{id:"",movieId:"",userId:"",url:"",img:"",freeTime:"",free:"",currAvailable:"",count:0,time:0}},onLoad:function(e){var t=this;this.options=e,this.movieId=this.options.movieId,this.firstCheckDesc=!0;var i=h.systemInfoSync();this.setData({ios:/ios/i.test(i.system)}),setTimeout((function(){t.setData({statImg:h.img(c,24,24)})}),3e3),e.utm_source&&(h._forceMovieCinemaLocate=!0),e.from&&(this.val_val={custom:{from:e.from}}),this.setData(e);var a=i.model;this.setData({iPhoneX:a.includes("iPhone11")||a.includes("iPhone X")}),this.checkPurchaseTimer()},checkDescContent:function(e){var t=this;if(this.data.playInfo.briefInfo){var i=this.data.showSpreadText,a=wx.createSelectorQuery(),o=0;if(a.select(".movie-desc-content>#desc-text").boundingClientRect(),a.exec((function(e){o=e[0].height,i=o>40,t.setData({showSpreadText:i,spreadMovieDescWrap:!i})})),e){var n="b_movie_raleb55v_mc";i&&(n="b_movie_h6quizrj_mc"),this.stats(n,{movie_id:this.movieId})}}},toggleGiftDetail:function(){var e=this.data,t=e.toggleGiftDetail,i=e.playInfo,a="b_movie_cfrlj0xk_mc";t&&(a="b_movie_bh1s3rnf_mc"),this.stats(a,{movie_id:i.movieId}),this.setData({toggleGiftDetail:!t})},onUnload:function(){this.longVstats(),this.clearTimer()},onShow:function(){var e=this;this.data.onPlayOption,this.loadPreview(),this.loadVideo(),this.loadRelateMovies(),h.systemInfo().then((function(t){e.setData({height:t.windowHeight-225})})),this.data.showOtherGroupPane&&(this.cdSwipe=this.cdSwipe||this.selectComponent("#cdSwipe"),this.cdSwipe.initGroupTimer())},setAlertNetworkTypeVal:function(){var e=h.get("vodVideoNetworkChoosedVal");this.alertNetworkTypeVal=e},checkPurchaseTimer:function(){var e=this,t=this.data,i=t.isPurchased,a=t.isElephant,o=t.isSenyu;this.checkTimer=setInterval((function(){i&&(a||o||e.pauseVideo(),e.clearTimer())}),1500)},clearTimer:function(){this.checkTimer&&clearInterval(this.checkTimer)},onTapNavi2:function(e){this.onTapNavi(e.detail)},handlePlayCount:function(e){var t=e;return t>1e4&&(t=(t/1e4).toFixed(1)+"万"),t},handleGiftDetail:function(e){var t="",i="",a="",o=[],n="";if(e&&e.giftPacket&&e.giftPacket.line3){a=(o=e.giftPacket.line3.split("$$"))[1];var s=o[2].indexOf("@");i=o[2].slice(s+2),n=o[2].slice(0,s),t=o[0]+a+o[2].slice(0,s)}this.setData({line3Arr:o,ableClick:a,endStr:n,line3Str:t,color:i,secondTitle:e&&e.giftPacket&&e.giftPacket.secondTitle||"",secondLine1:e&&e.giftPacket&&e.giftPacket.secondLine1||"",secondLine2:e&&e.giftPacket&&e.giftPacket.secondLine2||""})}},"onUnload",(function(){this.data.tenvideoPlayTime&&r.default.clear("tenvideoPlayCutDown"),this.data.playInfo&&this.data.playInfo.movieType?this.stats("b_movie_sszp1k56_mc",{custom:{play_time:this.currentTime,anthology:this.data.onPlayOption.episodes}}):this.stats("b_movie_sszp1k56_mc",{custom:{trailer_play_time:this.currentTime}})})),t(a,"handleElephantData",(function(e){var t=this,i=this.data,a=i.isPurchased,n=i.playInfo,s=[];if(a){s[0]=n.feature,s[0].status="active",s[0].episodes=0,s[0].ifFreeWatch=n.ifFreeWatch,s[0].time=n.feature.time,s[0].freeTime=this.formatPrePlayTime(n.feature.time);var r=this.formatPrePlayTime(n.feature.time);e.onPlayOption={id:n.feature.id,movieId:n.movieId,url:n.feature.url,img:h.img(n.preview.img,824,450),freeTime:r,time:n.feature.time,free:e.available,currAvailable:e.available,count:this.handlePlayCount(n.allPlayCount),hasPlayed:!1,episodes:0,ifFreeWatch:n.ifFreeWatch}}else{s[0]=n.preview,s[0].status="active",s[0].episodes=0,s[0].ifFreeWatch=n.ifFreeWatch,s[0].time=n.preview.time,s[0].freeTime=this.formatPrePlayTime(n.preview.time);var l=this.formatPrePlayTime(n.preview.time);e.onPlayOption={id:n.preview.id,movieId:n.movieId,url:n.preview.url,img:h.img(n.preview.img,824,450),freeTime:l,time:n.preview.time,free:e.available,currAvailable:e.available,count:this.handlePlayCount(n.allPlayCount),hasPlayed:!1,episodes:0,ifFreeWatch:n.ifFreeWatch}}e.partsArr=s,this._onLoadedData(e.onPlayOption),this.setData(o({},e),(function(){t.firstCheckDesc&&(t.checkDescContent(),t.firstCheckDesc=!1),t.replay()}))})),t(a,"handleMovieType",(function(e,t){var a=this,o=[];if(1===e.movieType){var n=e.freeEpisodesPreview;n.length>0?(n=n.map((function(t){var i=t;return i.count=a.handlePlayCount(e.allPlayCount),i.ifFreeWatch=1,i.freeTime=a.formatPrePlayTime(t.time),i.time=t.time,i})),t.onPlayOption={id:n[0].id,movieId:e.movieId,url:n[0].url,img:h.img(n[0].img,824,450),freeTime:this.formatPrePlayTime(n[0].time),time:n[0].time,free:t.available,currAvailable:t.available,count:e.allPlayCount,hasPlayed:!1,episodes:1,ifFreeWatch:1}):t.onPlayOption={id:0,movieId:e.movieId,url:"",img:"",freeTime:this.formatPrePlayTime(0),time:0,free:!1,currAvailable:t.available,count:e.allPlayCount,hasPlayed:!1,episodes:0,ifFreeWatch:0};var s=[];if(2!==e.viewMethod&&3!==e.viewMethod||!t.available||t.activeGiftInfo&&2!==t.activeGiftInfo.activeStatus)for(var r=1;r<=e.updateEpisodes;r++)r>n.length&&s.push({ifFreeWatch:0,episodes:r,freeTime:0,time:0});else(s=e.payEpisodes).length>0&&(s=s.map((function(e){var t=e;return t.ifFreeWatch=0,t.freeTime=0,t})));o.splice.apply(o,[1,0].concat(i(n),i(s))),o.forEach((function(e){e.hasPlayed=!1}))}else{o[0]=e.preview,o[0].status="active",o[0].episodes=0,o[0].ifFreeWatch=e.ifFreeWatch,o[0].time=e.preview.time,o[0].freeTime=this.formatPrePlayTime(e.preview.time);var l=this.formatPrePlayTime(e.preview.time);t.onPlayOption={id:e.preview.id,movieId:e.movieId,url:e.preview.url,img:h.img(e.preview.img,824,450),freeTime:l,time:e.preview.time,free:t.available,currAvailable:t.available,count:this.handlePlayCount(e.allPlayCount),hasPlayed:!1,episodes:0,ifFreeWatch:e.ifFreeWatch}}t.partsArr=o})),t(a,"handlePurchased",(function(){var e=this.data,t=e.isInGroup,i=e.isElephant,a=e.isSenyu,o=e.groupButton,s=e.isPurchased,r=e.validUntil,l=!!o&&!s&&o.group_list&&o.group_list.length>0&&!t&&2===parseInt(o.open_group);if(s){i||a||this.pauseVideo(),this.setData({showPurchasShade:!0,purchasedEnd:s,validDateTxt:n.default.formatDate(new Date(r),"yyyy.MM.dd hh:mm"),showOtherGroupPane:!!l});try{this.stats("b_fegn08gc")}catch(e){}}else this.setData({showOtherGroupPane:!!l,showPurchasShade:!1})})),t(a,"handleHxVideo",(function(e){var t=this,i=this.data,a=i.playInfo;i.isPurchased,wx.setNavigationBarTitle({title:a.movieName});var n=e.groupButton,s=e.buyButton;a.allPlayCount=this.handlePlayCount(a.allPlayCount),this.handleMovieType(a,e),this.formatPrePlayTime(a.preview.time),this.setData(o({},e,{toHxMiniDetail:n||s||!this.data.ios?"":"to-hx-mini-detail"}),(function(){t.firstCheckDesc&&(t.checkDescContent(),t.firstCheckDesc=!1),t.handleChoosePart(null,e.onPlayOption)}))})),t(a,"handleGroup",(function(){var e=this,t=this.data,i=t.groupButton;if(t.isInGroup){var a=i.group_end_time,n=i.activity_end_time,r=Math.min(a,n);(0,s.default)(r,(function(t){e.setData({countDownData:{time:o({},t)}})}))}})),t(a,"loadPreview",(function(){var e=this,t=(this.data.ios,h&&h.$systemInfo&&h.$systemInfo.model?h.$systemInfo.model.includes("iPhone")?"iphone":"android":null);return h.riskWrapper().then((function(i){var a=i&&i[2]?i[2]:"";return h.request().get("/vod/video/combination.json").host("vodViCom").header({token:n.default.safeGet(h,"$user.token",""),ci:n.default.getCityAlter().id,clientType:"wechat_small_program",channel:h.channelId,uuid:h.$uuidV2,"content-type":"application/json","user-agent":"wxapp",fingerprint:a}).query({movieId:e.movieId,channelId:h.channelId,utm_medium:t,utm_term:h.version,ci:n.default.getCityAlter().id}).end()})).then((function(t){if(t.body.success){var i=t.body.data,a=i.playInfo,s=i.coupon,l=void 0===s?{}:s,d=i.groupButton,c=void 0===d?{}:d,u=i.buyButton,m=void 0===u?{}:u,v=i.preSellInfo,p=i.activeGiftInfo,f=void 0===p?{}:p,y=i.available,g=i.prizeFlow,_=void 0===g?{}:g,w=i.gotPrizeInfo,I=void 0===w?{}:w,P=i.trafficInfo,T=void 0===P?{}:P;_.hasEntityPrize&&I.gotEntityPrize&&0===T.status&&wx.showModal({content:T&&T.content||"",confirmText:"填写地址",cancelText:"取消",confirmColor:"#F03D37",success:function(t){t.confirm?(e.stats("b_movie_9f3al7sx_mc"),e.gotoAddress({},!0)):e.stats("b_movie_6etzrrzm_mc")},complete:function(){e.stats("view","b_movie_q205fvzi_mv")}}),i&&i.ultimate&&i.ultimate.imgList&&(i.ultimate.imgList=i.ultimate.imgList.map((function(e){if(e){var t=e;e=h.img(t,760,435)}return e}))),i.hasButton=Object.keys(m).length>0||Object.keys(c).length>0||i.available||1===i.playInfo.ifFreeWatch,i.inMaoyanFreePlayAll=a&&0===a.movieType&&a.preview&&0===a.preview.time&&a.preview.url,l&&Object.keys(l).length>0&&e.handleGiftDetail(l);var b=v&&1===v.preSellStatus;b&&(i.preSellEndDate=n.default.formatDate(new Date(Number(v.preSellEndTs)),"yyyy.MM.dd hh:mm"),r.default.initObj("tenvideoPlayCutDown",{time:Number(v.preSellEndTs)-(new Date).getTime()},["time"],(function(t){var i=t.time_cd,a=t.time_over;e.setData({tenvideoPlayTime:o({},i,{over:a})})}),!0)),f&&f.activeUntil&&(i.activeGiftInfo.activeUntil=n.default.formatDate(new Date(Number(f.activeUntil)),"yyyy.MM.dd hh:mm"));var D=f&&2==f.activeStatus&&b;e.setData(o({},i,{isInGroup:c&&1==c.status||!1,isPurchased:i.available,toggleGiftDetail:i.available,isElephant:1===i.playInfo.dealChannel,isTenVideo:3===i.playInfo.dealChannel,isIqiyi:4===i.playInfo.dealChannel,isSenyu:5===i.playInfo.dealChannel,isPresellActive:D,newUser:c.newUserGroup&&c.newUserGroup.show?1:2,isNoButton:D||!f&&b}),(function(){c&&Object.keys(c).length>0&&e.handleGroup(),e.handlePurchased(),1===a.dealChannel&&0===a.movieType?e.handleElephantData(i):e.handleHxVideo(i),e.viewReport()})),e.stats("pageView","",{status:y?1:2,u_profile:e.data.newUser,order_id:{buyButton:m&&m.dealId,groupButton:c&&c.deal_id},custom:{user_id:h.$user?h.$user.userId:"",utm_source:e.options.utm_source?e.options.utm_source:"",activity_id:c.activityId,trailer_play_time:e.currentTime||0,play_time:e.currentTime||0,anthology:e.data.onPlayOption&&e.data.onPlayOption.episodes||0,pagesource:""}},"c_movie_r161smkv")}})).catch((function(t){e.handleError(t),e.setData({emptyStatus:!0},(function(){e.viewReport()})),e.stats("pageView","",{status:"",u_profile:"",order_id:"",custom:{user_id:h.$user?h.$user.userId:"",utm_source:e.options.utm_source?e.options.utm_source:"",activity_id:"",trailer_play_time:0,anthology:0,pagesource:""}},"c_movie_r161smkv")}))})),t(a,"gotoTenH5Login",(function(e){var t="b_movie_kbt0bt8s_mc";e.currentTarget.dataset.index&&(t="b_movie_xog8961c_mc"),this.stats(t,{movie_id:this.options.movieId});var i=l.default.host.asgardredirect+"/jumptenvideo?stateCode=activate&movieId="+this.movieId+"&token="+n.default.safeGet(h,"$user.token","")+"&from=wxapp";h.goto(i)})),t(a,"formatPrePlayTime",(function(e){return""+Math.floor(e/60)})),t(a,"goToVod",(function(e){var t=e.currentTarget.dataset.info;this.stats("b_movie_3hw5vfcy_mc",{movie_id:this.options.movieId,custom:{related_id:t.movieId}}),wx.navigateTo({url:"/pages/vod/detail/index?movieId="+t.movieId})})),t(a,"loadRelateMovies",(function(){var e=this;h.request().get("/vod/video/relateMovies.json").host("vodViCom").header({token:n.default.safeGet(h,"$user.token",""),ci:n.default.getCityAlter().id,clientType:"wechat_small_program",channelId:h.channelId,uuid:h.$uuidV2,"content-type":"application/json"}).query({movieId:this.movieId}).end().then((function(t){var i=t.body.data.map((function(t){if(t&&t.score&&(t.score=t.score.toFixed(1)),t&&t.viewCount&&(t.viewCount=e.handlePlayCount(t.viewCount)),t&&t.img){var i=t.img;i=i.replace(/^http/,"https"),t.img=h.img(i,210,294)}return t}));e.relateMovies=i,e.setData({relateMovies:i},(function(){var t=wx.createSelectorQuery();t.select(".relate-movies-wrap").boundingClientRect(),t.select("#relateMovItem").boundingClientRect(),t.exec((function(t){t&&t[0]&&t[1]&&(e.relateMovScrWrapWidth=t[0].width,e.relareItemWidth=t[1].width,e.itemNumsInView=Math.ceil(t[0].width/t[1].width),e.relateMovReported(e.itemNumsInView))}))}))})).catch(this.handleError)})),t(a,"loadVideo",(function(){var e=this;h.request().get("/vod/video/relate.json").host("vodViCom").header({token:n.default.safeGet(h,"$user.token",""),ci:n.default.getCityAlter().id,clientType:"wechat_small_program",channel:h.channelId,uuid:h.$uuidV2,"content-type":"application/json"}).query({movieId:this.movieId,channelId:h.channelId}).end().then((function(t){if(t.body.success){var i=t.body.data.map((function(e){if(e&&e.img){var t=e.img;t=t.replace(/^http(?!s)/,"https"),e.img=h.img(t,570,350)}return e}));e.setData({videos:i})}})).catch(this.handleError)})),t(a,"onHide",(function(){this.pauseVideo(),this.hasMemoryChoose=!1,this.data.isShowDialog&&this.setData({isShowDialog:!1}),this.data.showOtherGroupPane&&(this.cdSwipe=this.selectComponent("#cdSwipe"),this.cdSwipe.clearCountDown())})),t(a,"secondsToTime",(function(e){var t=function(e){return e<10?"0"+e:e.toString()};return t(parseInt(e/60))+":"+t(parseInt(e%60))})),t(a,"setTitle",(function(){wx.setNavigationBarTitle({title:this.data.movieVO.name+" "+this.data.previews[this.data.current].tl})})),t(a,"playEvent",(function(e){this.data.isAutoPlay||this.stats("b_movie_sv5k0j45_mc",{movie_id:this.options.movieId}),this.setData({trialEnd:!1,purchasedEnd:!1,isPlaying:!0,isPlayed:!0,isAutoPlay:!1})})),t(a,"getPreviewVideo",(function(){return this.previewVideo||(this.previewVideo=wx.createVideoContext("previewVideo")),this.previewVideo})),t(a,"iconLoad",(function(e){var t=e.detail,i={iconWidth:t.width/(t.height/38),iconVisible:"visible"};this.setData(i)})),t(a,"longVstats",(function(){var e=this.data,t=e.onPlayOption,i=e.isAutoPlay;t.id&&this.stats("view","b_movie_8cskscyn_mv",{custom:{id:t.id,autoplay:i,elapsed:this.currentTime,percentage:100*(this.currentTime/t.time).toFixed(4)+"%",finished:this.currentTime/t.time>=.9,channel:h.channelId}})})),t(a,"timeupdate",(function(e){var t=e.detail.currentTime;this.currentTime=t})),t(a,"endedEvent",(function(){this.longVstats(),this.setData({trialEnd:!0,purchasedEnd:!1,isPlaying:!1}),this.getPreviewVideo().exitFullScreen()})),t(a,"pauseEvent",(function(){this.stats("b_movie_dgh43c3x_mc",{movie_id:this.options.movieId}),this.longVstats()})),t(a,"errorEvent",(function(){this.longVstats()})),t(a,"setActPart",(function(e){var t=this.data.partsArr;t.forEach((function(i,a){i.episodes===e?t[a].status="active":t[a].status="deactive"})),this.setData({partsArr:t})})),t(a,"controlsToggle",(function(e){e.detail.show&&this.isFullScreen?this.setData({isShowTrySee:!1}):this.setData({isShowTrySee:!0})})),t(a,"pauseVideo",(function(){this.getPreviewVideo().pause()})),t(a,"getNetworkType",(function(){var e=this.data.onPlayOption,t=this;wx.getNetworkType({success:function(i){var a=i.networkType;if("wifi"!=a.toLowerCase()){t.setAlertNetworkTypeVal();var o="boolean"==typeof t.alertNetworkTypeVal;t.hasMemoryChoose=!0,o?t.alertNetworkTypeVal?t.replay(!0):t.pauseVideo():(t.pauseVideo(),wx.showModal({title:"网络提示",content:"当前正在使用移动网络，继续播放将消耗流量。",confirmText:"继续播放",cancelText:"取消播放",confirmColor:"my"==h.$theme?"#333":"#02BB00",success:function(i){i.confirm&&(e.hasPlayed||t._onLoadedData(e),t.replay(!0),wx.setStorage({key:"vodVideoNetworkChoosedVal",data:i.confirm}))},complete:function(){t.setData({hadAlertNetworkType:!0})}}))}else t.replay(!1);t.setData({networkType:a})}})})),t(a,"rBuyGroup",(function(e){var t=this,i=this.data,a=i.thirdPartFlow,o=i.thirdPartUser,n=i.vipFlow,s=i.groupButton,r=i.newUser,l=i.playInfo,d=i.preSellInfo,c=i.buyButton;if(this.isLogin())if(!a||o){var u=function(){t.stats("b_movie_l3oz3s2h_mc",{movie_id:t.options.movieId});var e="/pages/goods/buy?movieId="+t.options.movieId+"&movieName="+encodeURIComponent(l.movieName)+"&dealId="+s.deal_id+"&activityId="+s.activityId+"&type=group_buy&u_profile="+r;n&&n.vipDealType&&(e+="&vipDealType="+n.vipDealType),l&&3==l.dealChannel&&(e+="&isGroupAct=true"),d&&1==d.preSellStatus&&(e+="&preSell=true"),wx.navigateTo({url:e})};if(c&&c.availabelCouponNum>0){var h="b_movie_nyxqjo0c_mc";wx.showModal({title:"使用提示",content:"您当前有"+c.availabelCouponNum+"张券，是否前往使用？",confirmText:"前往使用",cancelText:"继续拼团",confirmColor:"#333",success:function(i){i.confirm?t.rBuyMovie(e):(h="b_movie_crwqnzlu_mc",u()),t.stats(h,{movie_id:t.options.movieId})},complete:function(){t.stats("view","b_movie_41xj54j3_mv",{movie_id:t.options.movieId})}})}else u()}else this.goToAuth();else this.goToLogin(e)})),t(a,"rBuyMovie",(function(e){var t=this.data,i=t.thirdPartFlow,a=t.thirdPartUser,o=t.buyButton,n=t.newUser,s=t.vipFlow,r=t.preSellInfo,l=t.playInfo;if(this.isLogin()){if(i&&!a)return this.stats("b_movie_tava2ivf_mc",{index:e.currentTarget.dataset.index}),void this.goToAuth();var d="b_movie_lh3w9200_mc";"shade-alone"===e.currentTarget.dataset.type&&(d="b_movie_tzpn0qlz_mc"),this.stats(d,{movie_id:this.options.movieId});var c="/pages/goods/buy?movieId="+this.options.movieId+"&movieName="+encodeURIComponent(l.movieName)+"&dealId="+o.dealId+"&type=online_video&u_profile="+n;"1200486"===this.movieId?wx.navigateTo({url:c}):(s&&s.vipDealType&&(c+="&vipDealType="+s.vipDealType),"tenVideo"===e.currentTarget.dataset.source&&(c+="&videoSource=tenVideo"),r&&1==r.preSellStatus&&(c+="&preSell=true"),wx.redirectTo({url:c}))}else this.goToLogin(e)})),t(a,"gotoAddress",(function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=this.data,a=i.coupon,o=i.trafficInfo,n=void 0===o?{}:o,s=(i.movieId,null);t?n.jumperUrl&&(s=n.jumperUrl,h.goto(n.jumperUrl)):a.giftPacket.secondLine2.jumperUrl&&(s=a.giftPacket.secondLine2.jumperUrl,h.goto(a.giftPacket.secondLine2.jumperUrl)),this.stats("b_movie_csgib0yd_mc",{movie_id:this.options.movieId,custom:{url:s}})})),t(a,"goToMovieDetail",(function(e){this.stats("b_movie_89b1vp8h_mc",{movie_id:this.options.movieId}),wx.navigateTo({url:"/pages/movie/movie?movieId="+this.options.movieId})})),t(a,"goToMovieStat",(function(e){this.stats("b_a26j0zyr");var t=this.data.onPlayOption;wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent("https://piaofang.maoyan.com/open/video-stats/"+t.id)})})),t(a,"goToTrailer",(function(e){var t=e.currentTarget.dataset.id;this.stats("b_movie_b08ktay9_mc",{movie_id:this.options.movieId,productid:t}),wx.navigateTo({url:"/pages/vod/trailer/index?movieId="+this.options.movieId+"&videoId="+t})})),t(a,"goToMovies",(function(){this.stats("b_movie_67td7a7e_mc",{movie_id:this.options.movieId}),wx.switchTab({url:"/pages/movie/index"})})),t(a,"goToGruopHelp",(function(e){this.stats("b_movie_bxu2jv8y_mc",{movie_id:this.options.movieId});var t=e.currentTarget.dataset.groupId;wx.navigateTo({url:"/pages/vod/group-help/index?movie_id="+this.options.movieId+"&group_id="+t})})),t(a,"goToHX",(function(e){var t=this.data,i=t.singleButton,a=t.thirdPartFlow,o=t.thirdPartUser,n=t.playInfo,s=t.isTenVideo,r=t.isIqiyi;if(i&&i.playButtonContent){if(!this.isLogin())return void this.goToLogin(e);if(a&&!o)return this.stats("b_movie_tava2ivf_mc",{index:e.currentTarget.dataset.index}),void this.goToAuth()}var l="b_movie_eg805jpo_mc",d=e.currentTarget.dataset,c=d.type,u=d.iosnavi,m=d.click,v=void 0===m?"":m;"shade-to-hx"===c?l="b_movie_708kv52f_mc":"free-to-hx"===c?l="b_movie_i6n596a0_mc":"free-to-iqy"===c&&(l="b_movie_rkyo3k7u_mc");var p={movie_id:this.options.movieId};if(v&&(p.click=v),this.stats(l,p),s)h.goto("/wxa75efa648b60994b/"+n.smallAppSchema);else if(r)h.goto("/wxcd10170e55a1f55d/"+n.smallAppSchema);else{var f=void 0;if("to-hx-mini-detail"===u||n.smallAppSchema){if("to-hx-mini-detail"===u){var y={movieId:this.movieId,vtype:1===n.movieType?5:1,source:1};f="pages/index/index?redirect="+encodeURIComponent(JSON.stringify(y))}else f="pages/index/index?redirect="+encodeURIComponent(n.smallAppSchema);this.loadPreview().then((function(){wx.navigateToMiniProgram({appId:"wxe326406ceb0d5120",path:f,envVersion:"trial",extraData:{from:"my"}})}))}}})),t(a,"isLogin",(function(){var e=void 0;return h.checkLogin({success:function(){e=!0},fail:function(){e=!1}}),e})),t(a,"goToAuth",(function(){var e=l.default.host.asgardredirect+"/asgard/callback?movieId="+this.movieId+"&channelId="+h.channelId+"&token="+n.default.safeGet(h,"$user.token","")+"&from=wxapp";e="https://film.qq.com/h5/vplus/oauth/index.html?channelid=maoyan&actType=2&type=wx&ru="+encodeURIComponent(e),h.goto(e,!0)})),t(a,"goToBanner",(function(){if(this.data.banner.skipUrl){this.stats("b_movie_1dhllemp_mc",{movie_id:this.options.movieId});var e=this.data.banner.skipUrl;e.startsWith("http")?wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(e)}):wx.navigateTo({url:e})}})),t(a,"goToCoupon",(function(){wx.navigateTo({url:"../../membercard/coupons"})})),t(a,"onShareAppMessage",(function(e){var t=this;if("button"===e.from){var i=n.default.safeGet(e,"target.dataset.groupid",""),a=n.default.safeGet(this,"data.groupButton.shareInfo",{}),o=a.sr_pic||"https://p0.meituan.net/scarlett/3929f28bd530d3a28ffa64ed7694aadc187535.png",s=n.default.forwardShareURL("pages/vod/group-help/index?movie_id="+this.movieId+"&group_id="+i),r=n.default.shortCircuitArray(a.sr_desc,["“来者何人？”  “想和你拼团一起看电影的人”"]);return{title:r[Math.floor(Math.random()*r.length)],path:s,imageUrl:o,fail:function(){t.toast("取消分享")}}}return{imageUrl:this.data.shareImgUrl,title:this.data.shareInfo&&this.data.shareInfo.detailPageShareContent||"《"+this.data.playInfo.movieName+"》在线观看",path:n.default.forwardShareURL(),success:function(){},fail:function(){t.toast("取消分享")}}})),t(a,"relateMovScroll",(function(e){var t=this;n.default.throttle((function(){if(t.relateMovScrWrapWidth&&t.itemNumsInView&&t.relareItemWidth&&!t.allReported){var i=e.detail.scrollLeft,a=i<t.relateMovScrWrapWidth?1:Math.ceil(i/t.relateMovScrWrapWidth);if(!(a<=1)){var o=a*t.itemNumsInView;t.relateMovReported(o)}}}),500)})),t(a,"relateMovReported",(function(e){var t=this;this.relateMovies.slice(0,e).map((function(e){var i=e;return e.hasReported||(i.hasReported=!0,t.stats("view","b_movie_3hw5vfcy_mv",{related_id:e.movieId,movie_id:t.options.movieId})),i})),e>=this.relateMovies.length&&(this.allReported=!0)})),t(a,"toInvite",(function(){var e=this.data.playInfo;this.stats("b_036xta8z"),h.goto("/pages/goods/buy?dealId="+this.data.packetId+"&movieId="+this.options.movieId+"&movieName="+encodeURIComponent(e.movieName))})),t(a,"onScreenChange",(function(e){var t=this,i=e.detail,a=i.direction,o=i.fullScreen;this.isFullScreen=o,o?(this.stats("b_movie_6w1zbpdr_mc",{movie_id:this.options.movieId}),this.setData({isShowTrySee:!1})):(this.stats("b_m0lmw6d1"),this.setData({isShowTrySee:!0})),h.systemInfo().then((function(e){t.setData({direction:a})}))})),t(a,"changeShowStatus",(function(){this.setData({powerShowAll:!this.data.powerShowAll})})),t(a,"showOtherGroupDialog",(function(){this.setData({isShowDialog:!0})})),t(a,"hideOtherGroupDialog",(function(){this.setData({isShowDialog:!1})})),t(a,"handleChoosePart",(function(e,t){var i=this,a=t||e.currentTarget.dataset.partinfo;e&&this.stats("b_movie_nxoubrz9_mc",{movie_id:this.options.movieId,play_time:this.currentTime,custom:{anthology:a.episodes}});var o=this.data,n=o.onPlayOption,s=o.partsArr,r=o.available,l=o.isPlaying,d=(o.trialEnd,o.playInfo),c=(o.isPlayed,o.isElephant),u=o.isSenyu;if(n.episodes=a.episodes,r&&0==d.ifFreeWatch&&!c&&!u)return this.setActPart(a.episodes),void this.setData({isPlayed:!0});a.id&&a.url?(n.freeTime=this.formatPrePlayTime(a.time),n.currAvailable=!0,n.id=a.id,n.time=a.time,n.url=a.url,n.img=h.img(a.img,824,450),n.count=d.allPlayCount,n.free=!0,n.ifFreeWatch=a.ifFreeWatch,l=!0,a.hasPlayed||this._onLoadedData(n)):(n.url="",n.img="",n.id="",n.currAvailable=!1,n.freeTime=this.formatPrePlayTime(0),n.time=0,n.free=!1,n.count=d.allPlayCount,n.ifFreeWatch=0,l=!1,this.pauseVideo()),s.some((function(e,t){if(e.id===a.id&&!e.hasPlayed)return s[t].hasPlayed=!0,!0})),this.setActPart(a.episodes),this.setData({partsArr:s,onPlayOption:n,isPlaying:l,isAutoPlay:!0},(function(){n.id&&i.getNetworkType()}))})),t(a,"replay",(function(e){var t=this;e&&this.stats("b_movie_p2dnpla7_mc",{movie_id:this.options.movieId});var i=this.data,a=i.onPlayOption,o=i.playInfo,n=i.partsArr;a.url||(a={id:n[0].id,movieId:o.movieId,userId:h.$user?h.$user.id:"",url:n[0].url,img:h.img(n[0].img,824,450),freeTime:this.formatPrePlayTime(n[0].time),time:n[0].time,free:!0,ifFreeWatch:n[0].ifFreeWatch,count:o.allPlayCount},this.setActPart(1)),this.setData({playEnd:!1,onPlayOption:a},(function(){t.getPreviewVideo().play()}))})),t(a,"_onLoadedData",(function(e){var t=this,i={movieId:this.movieId,videoId:e.id,type:3};(0,d.videoCount)(i).then().catch((function(e){t.reportError(e)}))})),a))}();
},{isPage:true,isComponent:true,currentFile:'pages/vod/detail/index.js'});require("pages/vod/detail/index.js");$gwx27_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_3 || [];
function gz$gwx27_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'complexStatus']],[[2,'!'],[[7],[3,'nullData']]]])
Z([a,[3,'container '],[[2,'?:'],[[2,'!'],[[7],[3,'showMineHeader']]],[1,'bottom-float-msg'],[1,'']]])
Z([[8],'floatMsgArr',[[7],[3,'floatMsgArr']]])
Z([3,'floatMsg'])
Z([[7],[3,'showMineHeader']])
Z([3,'onTapNavi'])
Z([3,'good-info-container'])
Z([a,[3,'/pages/vod/detail/index?movieId\x3d'],[[7],[3,'movie_id']]])
Z([3,'content-container'])
Z([3,'b_movie_htvijxso_mc'])
Z([[9],[[8],'movie_id',[[7],[3,'movie_id']]],[[8],'custom',[[8],'activity_id',[[7],[3,'activity_id']]]]])
Z([[2,'&&'],[[7],[3,'activity_tag']],[[2,'!'],[[7],[3,'isIphone']]]])
Z([a,[3,'count-down '],[[2,'&&'],[[7],[3,'isIphone']],[1,'iphone-mobile']]])
Z([[2,'>'],[[6],[[7],[3,'price_end']],[3,'day']],[1,0]])
Z(z[13])
Z(z[5])
Z([3,'title-container'])
Z([a,z[7][1],z[7][2]])
Z([a,z[12][1],z[12][2]])
Z(z[13])
Z(z[13])
Z(z[11])
Z([3,'groups-container'])
Z([3,'collectFormId'])
Z([[2,'||'],[[2,'=='],[[7],[3,'complexStatus']],[1,'12']],[[2,'=='],[[7],[3,'complexStatus']],[1,'22']]])
Z([[2,'&&'],[[7],[3,'thirdPartFlow']],[[2,'!'],[[7],[3,'thirdPartUser']]]])
Z([[2,'=='],[[7],[3,'complexStatus']],[1,'02']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'vipFlow']],[[7],[3,'thirdPartUser']]],[[2,'==='],[[6],[[7],[3,'thirdPartUser']],[3,'memberType']],[1,1]]],[[7],[3,'vip_price']]])
Z(z[26])
Z(z[26])
Z([[2,'=='],[[7],[3,'complexStatus']],[1,'04']])
Z([[2,'||'],[[2,'=='],[[7],[3,'complexStatus']],[1,'24']],[[2,'=='],[[7],[3,'complexStatus']],[1,'14']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'complexStatus']],[1,'15']],[[2,'=='],[[7],[3,'group_sub_status']],[1,1]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'group_status']],[[7],[3,'GROUP_STATUS_FAILED']]],[[2,'=='],[[7],[3,'group_sub_status']],[1,1]]])
Z([[2,'&&'],[[7],[3,'thirdPartFlow']],[[7],[3,'thirdPartUser']]])
Z([[7],[3,'hasGroup']])
Z([[6],[[7],[3,'playInfo']],[3,'movieId']])
Z([3,'group-help'])
Z([[7],[3,'thirdPartFlow']])
Z([[7],[3,'thirdPartUser']])
Z([[7],[3,'thirdPartyText']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'thirdPartFlow']],[[7],[3,'singleButton']]],[[7],[3,'vipFlow']]],[[7],[3,'vip_price']]])
Z([[2,'=='],[[7],[3,'complexStatus']],[1,'12']])
Z([[7],[3,'fixedDetail']])
Z([3,'item'])
Z(z[43])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([[2,'||'],[[2,'=='],[[7],[3,'complexStatus']],[1,'14']],[[2,'=='],[[7],[3,'complexStatus']],[1,'24']]])
Z([[9],[[8],'showAttentionModal',[[7],[3,'showAttentionModal']]],[[8],'attentionMessage',[[7],[3,'attentionMessage']]]])
Z([3,'attentionDialog'])
Z([[7],[3,'showPaymentFailModal']])
Z([[7],[3,'nullData']])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_3=true;
var x=['./pages/vod/group-help/index.wxml','./tpl/group-activity/float-message/_index.wxml','./tpl/group-activity/attention-dialog/_coverIndex.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_3_1()
var oRE=e_[x[0]].i
var cSE=e_[x[0]].j
_ai(oRE,x[1],e_,x[0],1,1)
_ai(oRE,x[2],e_,x[0],1,63)
var oTE=_v()
_(r,oTE)
if(_oz(z,0,e,s,gg)){oTE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',1,e,s,gg)
var oZE=_v()
_(tWE,oZE)
var x1E=_oz(z,3,e,s,gg)
var o2E=_gd(x[0],x1E,e_,d_)
if(o2E){
var f3E=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oZE.wxXCkey=3
o2E(f3E,f3E,oZE,gg)
gg.f=cur_globalf
}
else _w(x1E,x[0],1,254)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,4,e,s,gg)){eXE.wxVkey=1
var c4E=_mz(z,'view',['catchtap',5,'class',1,'data-url',2],[],e,s,gg)
var h5E=_mz(z,'view',['class',8,'data-val_bid',1,'data-val_lab',2],[],e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,11,e,s,gg)){o6E.wxVkey=1
}
var c7E=_n('view')
_rz(z,c7E,'class',12,e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,13,e,s,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(c7E,l9E)
if(_oz(z,14,e,s,gg)){l9E.wxVkey=1
}
o8E.wxXCkey=1
l9E.wxXCkey=1
_(h5E,c7E)
o6E.wxXCkey=1
_(c4E,h5E)
_(eXE,c4E)
}
else{eXE.wxVkey=2
var a0E=_mz(z,'view',['catchtap',15,'class',1,'data-url',2],[],e,s,gg)
var eBF=_n('view')
_rz(z,eBF,'class',18,e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,19,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,20,e,s,gg)){oDF.wxVkey=1
}
bCF.wxXCkey=1
oDF.wxXCkey=1
_(a0E,eBF)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,21,e,s,gg)){tAF.wxVkey=1
}
tAF.wxXCkey=1
_(eXE,a0E)
}
var xEF=_n('view')
_rz(z,xEF,'class',22,e,s,gg)
var cHF=_mz(z,'form',['reportSubmit',-1,'bindsubmit',23],[],e,s,gg)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,24,e,s,gg)){hIF.wxVkey=1
}
var oJF=_v()
_(cHF,oJF)
if(_oz(z,25,e,s,gg)){oJF.wxVkey=1
var tOF=_v()
_(oJF,tOF)
if(_oz(z,26,e,s,gg)){tOF.wxVkey=1
}
tOF.wxXCkey=1
}
else if(_oz(z,27,e,s,gg)){oJF.wxVkey=2
var ePF=_v()
_(oJF,ePF)
if(_oz(z,28,e,s,gg)){ePF.wxVkey=1
}
ePF.wxXCkey=1
}
else{oJF.wxVkey=3
var bQF=_v()
_(oJF,bQF)
if(_oz(z,29,e,s,gg)){bQF.wxVkey=1
}
bQF.wxXCkey=1
}
var cKF=_v()
_(cHF,cKF)
if(_oz(z,30,e,s,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(cHF,oLF)
if(_oz(z,31,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cHF,lMF)
if(_oz(z,32,e,s,gg)){lMF.wxVkey=1
}
var aNF=_v()
_(cHF,aNF)
if(_oz(z,33,e,s,gg)){aNF.wxVkey=1
}
hIF.wxXCkey=1
oJF.wxXCkey=1
cKF.wxXCkey=1
oLF.wxXCkey=1
lMF.wxXCkey=1
aNF.wxXCkey=1
_(xEF,cHF)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,34,e,s,gg)){oFF.wxVkey=1
var oRF=_mz(z,'thirdPartUser',['hasGroup',35,'movieId',1,'path',2,'thirdPartFlow',3,'thirdPartUser',4,'thirdPartyText',5],[],e,s,gg)
_(oFF,oRF)
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,41,e,s,gg)){fGF.wxVkey=1
}
else{fGF.wxVkey=2
var xSF=_v()
_(fGF,xSF)
if(_oz(z,42,e,s,gg)){xSF.wxVkey=1
}
xSF.wxXCkey=1
}
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
_(tWE,xEF)
var oTF=_v()
_(tWE,oTF)
var fUF=function(hWF,cVF,oXF,gg){
var oZF=_v()
_(oXF,oZF)
if(_oz(z,45,hWF,cVF,gg)){oZF.wxVkey=1
var l1F=_v()
_(oZF,l1F)
if(_oz(z,46,hWF,cVF,gg)){l1F.wxVkey=1
}
l1F.wxXCkey=1
}
oZF.wxXCkey=1
return oXF
}
oTF.wxXCkey=2
_2z(z,43,fUF,e,s,gg,oTF,'item','index','item')
var bYE=_v()
_(tWE,bYE)
if(_oz(z,47,e,s,gg)){bYE.wxVkey=1
}
var a2F=_v()
_(tWE,a2F)
var t3F=_oz(z,49,e,s,gg)
var e4F=_gd(x[0],t3F,e_,d_)
if(e4F){
var b5F=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
a2F.wxXCkey=3
e4F(b5F,b5F,a2F,gg)
gg.f=cur_globalf
}
else _w(t3F,x[0],1,9008)
eXE.wxXCkey=1
bYE.wxXCkey=1
_(oTE,tWE)
}
var lUE=_v()
_(r,lUE)
if(_oz(z,50,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(r,aVE)
if(_oz(z,51,e,s,gg)){aVE.wxVkey=1
}
_ic(x[3],e_,x[0],e,s,r,gg);
oTE.wxXCkey=1
oTE.wxXCkey=3
lUE.wxXCkey=1
aVE.wxXCkey=1
oRE.pop()
oRE.pop()
cSE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/group-help/index.wxml'] = [$gwx27_XC_3, './pages/vod/group-help/index.wxml'];else __wxAppCode__['pages/vod/group-help/index.wxml'] = $gwx27_XC_3( './pages/vod/group-help/index.wxml' );
	;__wxRoute = "pages/vod/group-help/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vod/group-help/index.js";define("pages/vod/group-help/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function a(o,n){try{var r=e[o](n),s=r.value}catch(t){return void i(t)}if(!r.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}var i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},a=(t(require("../../../models/url")),t(require("../../../scripts/md5")),t(require("./scripts/cookie"))),o=t(require("../../../scripts/utils")),n=t(require("./tpl/group-activity/float-message/_index")),r=t(require("./tpl/group-activity/attention-dialog/_index")),s=t(require("./scripts/group-activity")),d=t(require("./constant/_status")),u=t(require("../../../scripts/countdown")),c=t(require("../../../scripts/config")),p=getApp(),l={data:{ROLE_OTHER:0,ROLE_CHIEF:1,ROLE_MEMBER:2,GROUP_STATUS_START:1,GROUP_STATUS_ING:2,GROUP_STATUS_ERR:3,GROUP_STATUS_SUCCESS:4,GROUP_STATUS_FAILED:5,direction:"vertical"},onLoad:function(t){var e=this,i=t.group_id,a=t.movie_id;this.options=t,l.val_val={movie_id:a},i>=0&&a?this.setData({group_id:i,movie_id:a},(function(){e.initData(!0),e.attentionDialog=new r.default(p,e)})):this.setData({nullData:!0},(function(){e.viewReport()})),this.initTimer=this.initTimer.bind(this),this.submitGaOrder=o.default.throttle(this.submitGaOrder.bind(this),2e3),this.reloginBtnHandle=o.default.throttle(this.reloginBtnHandle.bind(this),2e3)},onShow:function(){var t=this;wx.getStorage({key:"vodVideoNetworkChoosedVal",success:function(e){t.alertNetworkTypeVal=!0===e.data}})},onScreenChange:function(t){var e=t.detail.direction;this.setData({direction:e})},onLeave:function(){u.default.clear("millTimer")},loginRefresh:function(){this.initData()},getPowerInfo:function(){var t=this,e=(this.data.movie_id,p&&p.$systemInfo&&p.$systemInfo.model?p.$systemInfo.model.includes("iPhone")?"iphone":"android":null);return p.riskWrapper().then((function(i){var a=i&&i[2]?i[2]:"";return p.request().get("/vod/video/combination.json").host("vodViCom").header({token:o.default.safeGet(p,"$user.token",""),"content-type":"application/json",ci:p.$location.city?p.$location.city.id:"",channelId:p.channelId,clientType:p.clientType,uuid:p.$uuidV2,"user-agent":"wxapp",fingerprint:a}).query({movieId:t.data.movie_id,channelId:p.channelId,utm_medium:e,fromGroup:!0,utm_term:p.version,ci:p.$location.city?p.$location.city.id:""}).end().then((function(t){var e=t.body;return e.success?e.data:{}}))}))},getGroupInfo:function(){var t=this.data.group_id,e=p.channelId;return p.riskWrapper().then((function(i){var o=i&&i[2]?i[2]:"",n={uuid:p.$uuidV2,"user-agent":"wxapp",channelId:e,fingerprint:o,utm_term:p.version};return p.$user.token&&(n.TOKEN=p.$user.token),p.request().get("/group/buyDetail").host("purchase").header(n).query({group_id:t,channelId:e,utm_term:p.version,ci:p.$location.city?p.$location.city.id:""}).end().then((function(t){return a.default.setParam(d.default.COOKIE.RISK,t.header["Set-Cookie"]),t.body})).then((function(t){var e=t.data;return e.people&&(e.people=e.people.map((function(t){return t&&t.user_pic&&(t.user_pic=p.img(t.user_pic,112,112)),t}))),0===t.ret?e:{}}))}))},dealWithPeoples:function(t,e,i){var a=(new Date).getTime()/1e3;for(t.forEach((function(t){t.isExpire=t.expire_time&&t.expire_time<a}));t.length<e;)t.push({user_pic:"https://p0.meituan.net/scarlett/1a58ef0df07bb041949c277aa0ccc49d1340.jpg"});return t},shapeDetail:function(t){return t.countdownClass="",5!=t.group_status&&4!=t.group_status&&(t.countdownClass="countdown"),t},onPullDownRefresh:function(){this.initData()},formatPrePlayTime:function(t){return t&&t.preview&&t.preview.time?Math.floor(t.preview.time/60)+"分钟":""},initData:function(t){var e=this;this.notAutoCloseLoading(!0),Promise.all([this.getGroupInfo(),this.getPowerInfo()]).then((function(a){e.notAutoCloseLoading(!1);var r=a[0],s=a[1];if(Object.keys(r).length>0){e.floatMsg||(e.floatMsg=new n.default(p,e,r.activity_id)),r.people=e.dealWithPeoples(r.people||[],r.group_max_people_num,r),r.vip_price=r.vip_price&&r.vip_price/100,r.pay_price=r.pay_price&&r.pay_price/100,r.groupSuccessStr=r.group_success_time?o.default.formatDate(new Date(1e3*r.group_success_time),"yyyy年MM月dd日 hh:mm:ss"):"--",r.viewExpireStr=r.view_movie_expire?o.default.formatDate(new Date(1e3*r.view_movie_expire),"yyyy年MM月dd日 hh:mm:ss"):"--";var d;d=s.thirdPartFlow&&!s.thirdPartUser?r.vip_price+"起":s.vipFlow&&1===s.thirdPartUser.memberType&&r.vip_price?r.vip_price:r.pay_price,wx.setNavigationBarTitle({title:"¥"+d+"看《"+s.playInfo.movieName+"》"});var u=""+r.role_id+r.group_status,c=1===r.role_id,h=r.participate_people_num>=1e4?(r.participate_people_num/1e4).toFixed(2)+"万":r.participate_people_num;r.group_remain_people_num=r.group_max_people_num-r.people.filter((function(t){return t.user_id})).length,r.goods_details&&(r.fixedDetail=JSON.parse(r.goods_details)),r=e.shapeDetail(r),s.freeTime=e.formatPrePlayTime(s.playInfo),s.vipDealType=s.vipFlow&&s.vipFlow.vipDealType?s.vipFlow.vipDealType:0,r.original_price>0&&(parseInt(r.original_price)%100>0?r.original_price=Math.floor(r.original_price/100)+"."+r.original_price%100:r.original_price=Math.floor(r.original_price/100));var _=null;e.setData(i({complexStatus:u,participateNumStr:h,showMineHeader:c},s,r,{defaultActivityImg:"https://p0.meituan.net/scarlett/170d6bfb936a46aaeb89d96d02fc4c3c15496.png"}),(function(){e.initTimer(),wx.onNetworkStatusChange((function(){c||e.checkNetworkType()})),c?e.stats("view","b_movie_htvijxso_mv",{movie_id:e.data.movie_id,custom:{activity_id:r.activity_id||""}}):(e.checkNetworkType(),_="b_movie_b_36usnvyp_mv"),l.val_cid="c_movie_0tf35dm5"})),"14"!==u&&"24"!==u||(_="b_movie_51ndd696_mv"),"04"===u&&(_="b_movie_b_oyhubog6_mv"),"12"!==u&&"22"!==u||(_="b_movie_tfujwul0_mv");try{e.stats("view",_,{movie_id:e.data.movie_id})}catch(t){e.handleError(t)}}else e.setData({nullData:!0},(function(){e.viewReport()}));t&&e.stats("pageView","",{status:r.role_id?1:2,type:"group_buy",custom:{activity_id:r.activity_id}},"c_movie_0tf35dm5")})).catch((function(t){e.notAutoCloseLoading(!1),e.toast(t.msg),e.setData({nullData:!0},(function(){e.viewReport()})),e.stats("pageView","",{status:groupInfo.role_id?1:2,type:"group_buy",custom:{activity_id:groupInfo.activity_id||""}},"c_movie_0tf35dm5")}))},initTimer:function(){var t=this,e=(new Date).getTime(),i=Math.min(this.data.group_end_time,this.data.activity_end_time);if(2==this.data.group_status&&i&&1e3*i>e){var a={endTime:1e3*i-e};u.default.initObj("millTimer",a,["endTime"],(function(e){var i=e.endTime_cd;t.setData({groupLastTimeStr:i.hour+":"+i.minutes+":"+i.second+":"+i.millSecond,price_end:i}),e.endTime_over&&(u.default.clear("millTimer"),t.initData())}),!1,100)}},submitGaOrder:function(t){var i=this;if(p.$user.mobile){var a,o=this.data,n=o.movie_id,r=o.playInfo,u=t.currentTarget.dataset.type,c=void 0===u?d.default.GA_GROUP_OPT.ASSISTANCE:u;a=this.data.vipFlow&&this.data.thirdPartUser&&1===this.data.thirdPartUser.memberType&&this.data.vip_price?this.data.vip_price:this.data.pay_price,s.default.pay(this,this.data.deal_id,{type:c,activity_id:this.data.activity_id,group_id:this.data.group_id},function(){var t=e(regeneratorRuntime.mark((function t(e,a,o){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.subscribeMessage();case 2:i.notAutoCloseLoading(!0,"支付中"),s.default.checkDealStatus(e,(function(t,e){t==d.default.GA_PAY_STATUS.SUCCESS?(i.notAutoCloseLoading(!1),s.default.toast({mask:!1,title:"您已成功参与本次拼团",icon:"none",complete:function(t){i.initData()}}),i.attentionDialog.checkAttentionDialog((function(){}),"您已成功参加本拼团！")):t==d.default.GA_PAY_STATUS.REFUND||t==d.default.GA_PAY_STATUS.REFUNDING?(i.notAutoCloseLoading(!1),i.setData({showPaymentFailModal:!0},(function(){i.initData(),i.viewReport()}))):t!=d.default.GA_PAY_STATUS.ONGOING&&(i.notAutoCloseLoading(!1),s.default.toast({title:e,icon:"none"}))}));case 4:case"end":return t.stop()}}),t,i)})));return function(e,i,a){return t.apply(this,arguments)}}(),(function(t){t=t.body||t,i.toast(t.errMsg||t.message||"支付失败")}),a,this.data.vipDealType,n,r.movieName)}else wx.redirectTo({url:"/pages/goods/buy?movieId="+this.data.movie_id+"&movieName="+encodeURIComponent(this.data.playInfo.movieName)+"&dealId="+this.data.deal_id+"&activityId="+this.data.activity_id+"&groupId="+this.data.group_id+"&type=group_buy&preSell="+this.options.preSell+"&isGroupAct="+(3===this.data.deal_channel_id&&0==this.data.playInfo.viewMethod)})},closeDialog:function(){this.setData({showPaymentFailModal:!1}),this.stats("b_movie_c6omwpat_mc",{movie_id:this.data.movie_id})},initVideoCtx:function(){this.videoCtx||(this.videoCtx=wx.createVideoContext("movieVideo"))},playVideo:function(){this.initVideoCtx(),this.videoCtx.play()},pauseVideo:function(){this.initVideoCtx(),this.videoCtx.pause()},checkNetworkType:function(){var t=this,e="boolean"==typeof this.alertNetworkTypeVal;wx.getNetworkType({success:function(i){"wifi"!=i.networkType.toLowerCase()?e?t.alertNetworkTypeVal?t.playVideo():t.pauseVideo():(t.pauseVideo(),wx.showModal({title:"网络提示",content:"当前正在使用移动网络，继续播放将消耗流量。",confirmText:"继续播放",cancelText:"取消播放",confirmColor:"my"==p.$theme?"#333":"#02BB00",success:function(e){e.confirm&&t.playVideo(),wx.setStorage({key:"vodVideoNetworkChoosedVal",data:e.confirm})}})):t.playVideo()}})},onShareAppMessage:function(t){var e=this.data.share_info,i=(e=e||{}).sr_pic||"https://p0.meituan.net/scarlett/3929f28bd530d3a28ffa64ed7694aadc187535.png",a=o.default.forwardShareURL(),n=o.default.shortCircuitArray(e.sr_desc,["“来者何人？”  “想和你拼团一起看电影的人”"]),r=n[Math.floor(Math.random()*n.length)];return"14"!==this.data.complexStatus&&"24"!==this.data.complexStatus||(r="《"+this.data.playInfo.movieName+"》在线观看",a=o.default.forwardShareURL("pages/vod/detail/index?movieId="+this.data.movie_id),i=this.data.playInfo.img),(3===this.data.deal_channel_id&&this.data.playInfo&&0==this.data.playInfo.viewMethod||this.options.preSell)&&(a=o.default.forwardShareURL("",{preSell:this.options.preSell,isGroupAct:3===this.data.deal_channel_id&&0==this.data.playInfo.viewMethod})),this.stats("b_movie_3r90lyx7_mc",{movie_id:this.data.movie_id}),{title:r,path:a,imageUrl:i}},reloginBtnHandle:function(t){var e=this;if(!this.isLogin())return this.loginRefresh=this.initData.bind(this),void this.goToLogin(t);var i=this.data.thirdPartFlow&&!this.data.thirdPartUser;if(this.stats("b_apgmsbvp",{type:i?1:0}),i)this.goToAuth();else{var a=t.target.dataset.callback;a&&"string"==typeof a&&(a=this[a]),function(){if(a&&"function"==typeof a){var i={currentTarget:{dataset:{}}};t&&t.currentTarget&&t.currentTarget.dataset&&(i.currentTarget.dataset.type=t.currentTarget.dataset.type),a.call(e,i)}}()}},goToAuth:function(){var t=c.default.host.asgardredirect+"/asgard/callback?movieId="+this.options.movie_id+"&groupId="+this.options.group_id+"&channelId="+p.channelId+"&token="+o.default.safeGet(p,"$user.token","")+"&from=wxapp";t="https://film.qq.com/h5/vplus/oauth/index.html?channelid=maoyan&actType=2&type=wx&ru="+encodeURIComponent(t),p.goto(t,!0)},isLogin:function(){var t=void 0;return p.checkLogin({success:function(){t=!0},fail:function(){t=!1}}),t},notAutoCloseLoading:function(t,e){t?wx.showLoading({title:e||"数据加载中",mask:!0}):wx.hideLoading()},subscribeMessage:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i,a,o,n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.data.group_id,i={tpls:["V4im14fvLLci4RHsiNEhbGcAIeCsB7_fL7axIgyKL9c"],biz:t.SM_BIZ_ENUM.PURCHASE,scene:t.data.movie_id},a=3===t.data.deal_channel_id&&t.data.playInfo&&0==t.data.playInfo.viewMethod,(t.options.isGroupAct||a)&&i.tpls.push("BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8"),t.options.preSell&&i.tpls.push("gt2KxAhPv7tFD0jl8JsnYW9AOLv67c2Scn0dXx-qL3o"),e.next=7,t.requestSubscribeMessage(i).catch((function(t){return t}));case 7:return o=e.sent,n=new Promise((function(e){o&&o.success&&"single"===o.type&&o.allAccept?t.toast("活动开始时会通知你～",2e3,e):e()})),e.next=11,n;case 11:case"end":return e.stop()}}),e,t)})))()}};p.MoviePage(l)}();
},{isPage:true,isComponent:true,currentFile:'pages/vod/group-help/index.js'});require("pages/vod/group-help/index.js");$gwx27_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_4 || [];
function gz$gwx27_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'red-packet-container'])
Z([3,'red-packet'])
Z([[7],[3,'receivePage']])
Z([[2,'!'],[[7],[3,'hadReceived']]])
Z([[2,'&&'],[[6],[[7],[3,'redpacketInfo']],[3,'themeInfo']],[[6],[[6],[[7],[3,'redpacketInfo']],[3,'themeInfo']],[3,'movieTag']]])
Z([[6],[[6],[[6],[[7],[3,'receivedRedPacketInfo']],[3,'themeInfo']],[3,'extBonusList']],[3,'length']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'receivePage']]],[[2,'>'],[[6],[[7],[3,'redpacketInfo']],[3,'bonusQuantity']],[[6],[[7],[3,'redpacketInfo']],[3,'drawQuantity']]]],[[6],[[7],[3,'redpacketInfo']],[3,'canShare']]])
Z([[2,'&&'],[[7],[3,'receivePage']],[[2,'!'],[[7],[3,'hadReceived']]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'redpacketInfo']],[3,'bonusDrawList']],[3,'length']],[[6],[[6],[[7],[3,'receivedRedPacketInfo']],[3,'bonusDrawList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_4=true;
var x=['./pages/vod/invite/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_4_1()
var x7F=e_[x[0]].j
var o8F=_n('view')
_rz(z,o8F,'class',0,e,s,gg)
var c0F=_n('view')
_rz(z,c0F,'class',1,e,s,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,2,e,s,gg)){hAG.wxVkey=1
}
var oBG=_v()
_(c0F,oBG)
if(_oz(z,3,e,s,gg)){oBG.wxVkey=1
var lEG=_v()
_(oBG,lEG)
if(_oz(z,4,e,s,gg)){lEG.wxVkey=1
}
lEG.wxXCkey=1
}
else{oBG.wxVkey=2
var aFG=_v()
_(oBG,aFG)
if(_oz(z,5,e,s,gg)){aFG.wxVkey=1
}
aFG.wxXCkey=1
}
var cCG=_v()
_(c0F,cCG)
if(_oz(z,6,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(c0F,oDG)
if(_oz(z,7,e,s,gg)){oDG.wxVkey=1
}
hAG.wxXCkey=1
oBG.wxXCkey=1
cCG.wxXCkey=1
oDG.wxXCkey=1
_(o8F,c0F)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,8,e,s,gg)){f9F.wxVkey=1
}
f9F.wxXCkey=1
_(r,o8F)
_ic(x[1],e_,x[0],e,s,r,gg);
x7F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/invite/index.wxml'] = [$gwx27_XC_4, './pages/vod/invite/index.wxml'];else __wxAppCode__['pages/vod/invite/index.wxml'] = $gwx27_XC_4( './pages/vod/invite/index.wxml' );
	;__wxRoute = "pages/vod/invite/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vod/invite/index.js";define("pages/vod/invite/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../../../scripts/md5");e.MoviePage({val_cid:"c_0yhss5yb",data:{canDraw:!0,receivePage:!1,empty:!1,hadReceived:!1,hasNotes:!1,userInfo:{},redpacketInfo:null,receivedRedPacketInfo:null,bonusId:"",bonusCode:"",count:0,showRedPacket:!1},onLoad:function(){var t=this,a=e.systemInfoSync();this.setData({ios:/ios/i.test(a.system)}),e.checkLogin({success:function(){return t.judgeIfSame()}}),wx.hideShareMenu()},judgeIfSame:function(){this.options.shareId&&e.$user.userId?(wx.setNavigationBarTitle({title:"领取详情"}),this.setData({receivePage:!0,userInfo:e.$user.wxUserInfo.userInfo}),this.getShareDetail()):(this.setData({userInfo:e.$user.wxUserInfo.userInfo}),this.getDetailByOrderId())},shareNotify:function(){var t=this,a=this.data,o=a.bonusCode,n=a.bonusId,s=a.count;e.request().post("/market/share/bonus/share.json").header({token:e.$user.token}).send({bonusCode:o,bonusId:n,nickName:e.$user.wxUserInfo.userInfo.nickName,avatarUrl:e.$user.wxUserInfo.userInfo.avatarUrl,channelId:e.channelId}).host("api").ta().end((function(e,a){!a.body.success&&s<3?(t.shareNotify(),++s):s=0,t.setData({count:s})}))},getShareDetail:function(){var t=this,a=this.options,o=a.bonusCode,n=a.bonusId,s=e.$location;this.loading(!0),e.request().get("/market/share/bonus/detail.json").header({token:e.$user.token}).query({bonusId:n,bonusCode:o,channelId:e.channelId,ci:s.city?s.city.id:1}).host("api").ta().end((function(a,o){var n=o.body;t.loading(!1),n.success?(n.data.themeInfo.movieInfo.imgUrl=n.data.themeInfo.movieInfo.imgUrl.replace(/\/w\.h/,""),t.setData({redpacketInfo:n.data,showRedPacket:!0}),n.data.hasDraw&&t.openRedPacket()):(t.toast(n.errMsg),setTimeout((function(){e.goto(-1)}),2e3))})).catch((function(){t.loadingWithTitle({isLoading:!0,title:"网络错误，请重试",duration:2e3})}))},getDetailByOrderId:function(){var t=this,a=e.$location,o=this.options,n=o.orderId,s=o.share;this.loading(!0),e.request().get("/market/share/bonus/order/detail.json").header({token:e.$user.token}).host("api").query({orderId:n||s,channelId:e.channelId,nickName:e.$user.wxUserInfo.userInfo.nickName,avatarUrl:e.$user.wxUserInfo.userInfo.avatarUrl,ci:a.city?a.city.id:1}).ta().end((function(a,o){var n=o.body;t.loading(!1),n.success?(n.data.themeInfo.movieInfo.imgUrl=n.data.themeInfo.movieInfo.imgUrl.replace(/\/w\.h/,""),t.setData({redpacketInfo:n.data,bonusId:n.data.bonusId,bonusCode:n.data.bonusCode,showRedPacket:!0})):(t.toast(n.errMsg),setTimeout((function(){e.goto(-1)}),2e3))})).catch((function(){t.loadingWithTitle({isLoading:!0,title:"网络错误，请重试",duration:2e3})}))},onShareAppMessage:function(){this.stats("b_25161ew7");var a=this.data,o=a.bonusCode,n=a.bonusId,s=a.redpacketInfo,i=this.options.orderId,r="pages/vod/invite/index?shareId="+t(e.$user.userId)+"&bonusCode="+o+"&bonusId="+n+"&share="+i;return this.shareNotify(),{path:"pages/movie/index?"+e.shareParams({redirect:"/"+r}),title:s.themeInfo.shareTitle,imageUrl:s.themeInfo.shareImg}},openRedPacket:function(t){var a=this;t&&t.currentTarget.dataset.stats&&this.stats("b_bi2e73tp");var o=this.options,n=o.bonusId,s=o.bonusCode,i=e.$location;this.loading(!0),e.request().post("/market/share/bonus/draw.json").header({uuid:e.$uuidV2,token:e.$user.token}).send({bonusId:n,bonusCode:s,nickName:e.$user.wxUserInfo.userInfo.nickName||e.$user.userName,avatarUrl:e.$user.wxUserInfo.userInfo.avatarUrl,channelId:e.channelId,ci:i.city?i.city.id:1,clientType:9,version:e.version,fingerprint:e.getFingerprint()}).host("api").ta().end((function(t,o){var n=o.body;n.success?(n.data.themeInfo.movieInfo.imgUrl=n.data.themeInfo.movieInfo.imgUrl.replace(/\/w\.h/,""),a.setData({hadReceived:!0,receivedRedPacketInfo:n.data}),a.loading(!1)):(a.toast(n.errMsg),setTimeout((function(){e.goto(-1)}),2e3))})).catch((function(){a.loadingWithTitle({isLoading:!0,title:"网络错误，请重试",duration:2e3})}))},toUseTicket:function(t){var a=t.currentTarget.dataset.useUrl;e.goto(a)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vod/invite/index.js'});require("pages/vod/invite/index.js");$gwx27_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_5 || [];
function gz$gwx27_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showOrders']])
Z([[7],[3,'orders']])
Z([3,'orderId'])
Z([3,'order-item'])
Z([3,'gotoDetail'])
Z([3,'order-content'])
Z([[6],[[7],[3,'item']],[3,'detailUrl']])
Z([[6],[[7],[3,'item']],[3,'contentButton']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'bottomButtons']],[3,'length']],[1,0]])
Z([[7],[3,'showLoadMore']])
Z([[2,'==='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_5=true;
var x=['./pages/vod/order/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_5_1()
var eHG=e_[x[0]].j
var bIG=_v()
_(r,bIG)
if(_oz(z,0,e,s,gg)){bIG.wxVkey=1
var oJG=_n('view')
var fMG=_v()
_(oJG,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_n('view')
_rz(z,lSG,'class',3,oPG,hOG,gg)
var tUG=_mz(z,'view',['bindtap',4,'class',1,'data-url',2],[],oPG,hOG,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,7,oPG,hOG,gg)){eVG.wxVkey=1
}
eVG.wxXCkey=1
_(lSG,tUG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,8,oPG,hOG,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=2
_2z(z,1,cNG,e,s,gg,fMG,'item','index','orderId')
var xKG=_v()
_(oJG,xKG)
if(_oz(z,9,e,s,gg)){xKG.wxVkey=1
}
var oLG=_v()
_(oJG,oLG)
if(_oz(z,10,e,s,gg)){oLG.wxVkey=1
}
xKG.wxXCkey=1
oLG.wxXCkey=1
_(bIG,oJG)
}
_ic(x[1],e_,x[0],e,s,r,gg);
bIG.wxXCkey=1
eHG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/order/index.wxml'] = [$gwx27_XC_5, './pages/vod/order/index.wxml'];else __wxAppCode__['pages/vod/order/index.wxml'] = $gwx27_XC_5( './pages/vod/order/index.wxml' );
	;__wxRoute = "pages/vod/order/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vod/order/index.js";define("pages/vod/order/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({pageNo:1,pageSize:20,loadedAll:!1,lastTimeStamp:0,data:{showLoadMore:!1,showOrders:!1,orders:[]},onLoad:function(){e.checkLogin({success:function(){this.getAllOrders()}})},onShow:function(){},getOrders:function(t){var o=this,s={channelId:e.channelId,clientType:e.clientType,orderTypes:"13,15,28",pageNo:this.pageNo,pageSize:this.pageSize};t||(s.lastTimeStamp=this.lastTimeStamp||(new Date).getTime()),e.request().get("/ordercenter/allOrders.json").host("api").query(s).header({token:e.$user.token}).end().then((function(e){var s=e.body;if(wx.hideLoading(),s.success&&s.data){var a=s.data;a.length>0&&(o.lastTimeStamp=a[a.length-1].orderTime),t?o.setData({showLoadMore:!1,showOrders:!0,orders:a}):(0===a.length&&(o.loadedAll=!0),o.setData({showLoadMore:!1,showOrders:!0,orders:(o.data.orders||[]).concat(a)}))}else o.setData({showLoadMore:!1,showOrders:!0})})).catch((function(e){wx.hideLoading(),o.setData({showLoadMore:!1,showOrders:!0})}))},getAllOrders:function(){this.loadedAll=!1,this.pageNo=1,wx.showLoading(),this.getOrders(!0)},getMoreOrders:function(){this.loadedAll||(this.setData({showLoadMore:!0}),this.pageNo+=1,this.getOrders(!1))},onPullDownRefresh:function(){this.getAllOrders()},onReachBottom:function(){this.getMoreOrders()},gotoDetail:function(e){var t=e.currentTarget.dataset.url;t&&t.startsWith("/pages")&&wx.navigateTo({url:t})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vod/order/index.js'});require("pages/vod/order/index.js");$gwx27_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_6 || [];
function gz$gwx27_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'nullData']]])
Z([3,'container'])
Z([[2,'&&'],[[7],[3,'current']],[[6],[[7],[3,'current']],[3,'url']]])
Z([[2,'&&'],[[7],[3,'previews']],[[6],[[7],[3,'previews']],[3,'length']]])
Z([[7],[3,'previews']])
Z([3,'itemClicked'])
Z([3,'item'])
Z([[7],[3,'index']])
Z([3,'b_38ktghbv'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'current']],[3,'id']]])
Z([[7],[3,'nullData']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'external-pop-slider'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_6=true;
var x=['./pages/vod/trailer/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_6_1()
var oXG=e_[x[0]].j
var xYG=_v()
_(r,xYG)
if(_oz(z,0,e,s,gg)){xYG.wxVkey=1
var c2G=_n('view')
_rz(z,c2G,'class',1,e,s,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,2,e,s,gg)){h3G.wxVkey=1
}
var o4G=_v()
_(c2G,o4G)
if(_oz(z,3,e,s,gg)){o4G.wxVkey=1
var c5G=_v()
_(o4G,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_mz(z,'view',['bindtap',5,'class',1,'data-pindex',2,'data-val_bid',3],[],a8G,l7G,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,9,a8G,l7G,gg)){oBH.wxVkey=1
}
oBH.wxXCkey=1
_(t9G,bAH)
return t9G
}
c5G.wxXCkey=2
_2z(z,4,o6G,e,s,gg,c5G,'item','index','')
}
h3G.wxXCkey=1
o4G.wxXCkey=1
_(xYG,c2G)
}
var oZG=_v()
_(r,oZG)
if(_oz(z,10,e,s,gg)){oZG.wxVkey=1
}
var f1G=_v()
_(r,f1G)
if(_oz(z,11,e,s,gg)){f1G.wxVkey=1
var xCH=_mz(z,'yoda-slider',['bind:sliderEvent',12,'externalPopSlider',1,'id',2,'title',3],[],e,s,gg)
_(f1G,xCH)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xYG.wxXCkey=1
oZG.wxXCkey=1
f1G.wxXCkey=1
f1G.wxXCkey=3
oXG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/trailer/index.wxml'] = [$gwx27_XC_6, './pages/vod/trailer/index.wxml'];else __wxAppCode__['pages/vod/trailer/index.wxml'] = $gwx27_XC_6( './pages/vod/trailer/index.wxml' );
	;__wxRoute = "pages/vod/trailer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vod/trailer/index.js";define("pages/vod/trailer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/utils"),i=(t=e)&&t.__esModule?t:{default:t},a=require("../../../scripts/videoCount"),n=getApp(),o={101:"",102:"主创说",103:"独家片段"};n.MoviePage({data:{onPlaying:!0},val_cid:"c_movie_ni23ob6x",onLoad:function(t){var e=this;t.movieId?this.setData({movieId:t.movieId,videoId:t.videoId},(function(){e.initData()})):this.setData({nullData:!0})},onHide:function(){this.initVideoObj().pause()},initVideoObj:function(){return this.videoObj||(this.videoObj=wx.createVideoContext("video")),this.videoObj},onShow:function(){var t=this;wx.getStorage({key:"vodVideoNetworkChoosedVal",success:function(e){t.alertNetworkTypeVal=!0===e.data}})},changeNumToStr:function(t,e){for(var i=String(t);i.length<e;)i="0"+t;return i},formatTimeStr:function(t){var e=Math.floor(t/3600);e=e?this.changeNumToStr(e,2):e;var i=this.changeNumToStr(Math.floor(t%3600/60),2);return(e?e+":":"")+(i?i+":":"")+this.changeNumToStr(t%60,2)},initData:function(){var t=this;n.request().get("/vod/video/relate.json").host("vodViCom").header({ci:n.$location.city?n.$location.city.id:"",channelId:n.channelId,clientType:n.clientType,sign:"",uuid:n.$uuidV2,"content-type":"application/json"}).query({movieId:this.data.movieId,channelId:n.channelId}).end().then((function(e){var i=e.body;if(i.success&&i.data&&i.data.length>0){var a=i.data;a&&(a=a.map((function(t){if(t&&t.img){var e=t.img;t.img=n.img(e,240,136)}return t})));var r="";a.forEach((function(e){e.iconText=o[e.type],e.timeStr=t.formatTimeStr(e.time),r=r||e.movieName}));var s=a.find((function(e){return e.id==t.data.videoId}));s=s||a[0],t.setData({previews:a,current:s,movieName:r},(function(){wx.onNetworkStatusChange((function(){t.checkNetworkType()})),t.checkNetworkType(),t.staticPlay(s.id)}))}else t.setData({nullData:!0})})).catch((function(e){t.setData({nullData:!0})}))},setCurrent:function(t){var e=this;this.setData({current:t},(function(){e.staticPlay(t.id)}))},itemClicked:function(t){var e=t.currentTarget.dataset.pindex,i=this.data.previews[e];this.stats("b_movie_wyrfqgxt_mc",{movie_id:this.data.movieId}),this.hasMemoryChoose=!1,this.setCurrent(i)},changeNext:function(){var t=this.data.current,e=this.data.previews.findIndex((function(e){return e.id===t.id}))+1;if(e<this.data.previews.length){var i=this.data.previews[e];this.setCurrent(i)}},playEvent:function(){this.stats("b_9e0ms9l9"),this.checkNetworkType()},pauseEvent:function(){this.stats("b_q75g4dhe")},onShareAppMessage:function(){var t=this,e=this.data.current||{},a=o[e.type];return a=a?a+" | ":"",{title:"《"+this.data.movieName+"》"+a+(e.videoName||""),path:i.default.forwardShareURL(),imageUrl:e.img||"",success:function(){},fail:function(){t.toast("取消分享")}}},checkNetworkType:function(){var t=this;if(!this.hasMemoryChoose){var e="boolean"==typeof this.alertNetworkTypeVal;wx.getNetworkType({success:function(i){var a=i.networkType;"wifi"!=a.toLowerCase()&&"none"!=a.toLowerCase()&&(t.hasMemoryChoose=!0,e?t.alertNetworkTypeVal?t.initVideoObj().play():t.initVideoObj().pause():(t.initVideoObj().pause(),wx.showModal({title:"网络提示",content:"当前正在使用移动网络，继续播放将消耗流量。",confirmText:"继续播放",cancelText:"取消播放",confirmColor:"my"==n.$theme?"#333":"#02BB00",success:function(e){e.confirm&&t.initVideoObj().play(),wx.setStorage({key:"vodVideoNetworkChoosedVal",data:e.confirm})}})))}})}},staticPlay:function(t){var e=this,i={videoId:t,movieId:this.data.movieId,type:3};(0,a.videoCount)(i).then((function(t){return t.body})).then((function(i){if(i&&i.data&&"计数成功"===i.data.message){var a=e.data.previews,n=a.findIndex((function(e){return e.id===t}));n>=0&&(a[n].count=a[n].count+1,e.setData({previews:a}))}})).catch((function(t){return e.reportError(t)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vod/trailer/index.js'});require("pages/vod/trailer/index.js");