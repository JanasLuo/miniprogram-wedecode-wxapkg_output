var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/itemBase/components/itemPrice/itemPrice',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/itemBase/components/wqDialog/wqDialog',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/components/giftPool/giftPool',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/components/noticeDialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/components/noticeForm/index',{"component":true,"usingComponents":{"AddressLayer":"/pages/common-components/address-layer/index"},"componentPlaceholder":{"AddressLayer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/components/suit/suit',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/freight/freight',{"navigationBarTitleText":"配送费收费标准","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/arriveNotice/index',{"navigationBarTitleText":"到货通知","usingComponents":{"subscribe-guider":"/pages/common-components/subscribe-guider/index","Wq-dialog":"../../../itemBase/components/wqDialog/wqDialog","notice-form":"../../components/noticeForm/index","notice-dialog":"../../components/noticeDialog/index","privacy-popup":"/components/privacyPopup/privacyPopup"},"componentPlaceholder":{"subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/chooseShop/chooseShop',{"navigationBarTitleText":"选择门店","usingComponents":{"Item-price":"../../../itemBase/components/itemPrice/itemPrice","privacy-popup":"/components/privacyPopup/privacyPopup"}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/gift/gift',{"navigationBarTitleText":"赠品列表","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/giftPool/giftPool',{"navigationBarTitleText":"领取赠品","usingComponents":{"gift-pool":"../../components/giftPool/giftPool"}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/ldp/ldp',{"navigationBarTitleText":"选择门店","usingComponents":{"Item-price":"../../../itemBase/components/itemPrice/itemPrice"}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/pricereduceNotice/index',{"navigationBarTitleText":"降价通知","usingComponents":{"subscribe-guider":"/pages/common-components/subscribe-guider/index","Wq-dialog":"../../../itemBase/components/wqDialog/wqDialog","notice-form":"../../components/noticeForm/index","notice-dialog":"../../components/noticeDialog/index","privacy-popup":"/components/privacyPopup/privacyPopup"},"componentPlaceholder":{"subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/suit/suit',{"navigationBarTitleText":"优惠套装","usingComponents":{"suit":"../../components/suit/suit"}});__wxCodeSpace__.addComponentStaticConfig('pages/item_v2/subPackages/pages/yuyueResult/index',{"navigationBarTitleText":"预约结果","usingComponents":{"subscribe-guider":"/pages/common-components/subscribe-guider/index","Wq-dialog":"../../../itemBase/components/wqDialog/wqDialog","notice-dialog":"../../components/noticeDialog/index"},"componentPlaceholder":{"subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/item_v2/subPackages/components/giftPool/giftPool",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/item_v2/subPackages/components/suit/suit",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/item_v2/subPackages/pages/arriveNotice/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/item_v2/subPackages/pages/chooseShop/chooseShop",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/item_v2/subPackages/pages/gift/gift",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/item_v2/subPackages/pages/pricereduceNotice/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/item_v2/subPackages/pages/yuyueResult/index",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24 || [];
__WXML_GLOBAL__.ops_set.$gwx24=z;
__WXML_GLOBAL__.ops_init.$gwx24=true;
var nv_require=function(){var nnm={"p_./pages/item_v2/itemBase/js/wxs/setPrice.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml']={};
f_['./pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml']['setPrice'] =f_['./pages/item_v2/itemBase/js/wxs/setPrice.wxs'] || nv_require("p_./pages/item_v2/itemBase/js/wxs/setPrice.wxs");
f_['./pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml']['setPrice']();

f_['./pages/item_v2/itemBase/js/wxs/setPrice.wxs'] = nv_require("p_./pages/item_v2/itemBase/js/wxs/setPrice.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price,nv_decimalPlaces){var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice)){return(({nv_whole:nv_price,nv_int:nv_price,nv_decimal:'',}))};if (typeof nv_decimalPlaces == 'undefined'){nv_decimalPlaces = 2};var nv_sPrice = nv_fPrice.nv_toFixed(nv_decimalPlaces);var nv_aPrice = nv_sPrice.nv_split('.');return(({nv_whole:nv_sPrice,nv_int:nv_aPrice[(0)],nv_decimal:nv_aPrice[(1)] || '',nv_float:nv_fPrice,}))});return nv_module.nv_exports;}

f_['./pages/item_v2/subPackages/components/giftPool/giftPool.wxml']={};
f_['./pages/item_v2/subPackages/components/giftPool/giftPool.wxml']['setPrice'] =f_['./pages/item_v2/itemBase/js/wxs/setPrice.wxs'] || nv_require("p_./pages/item_v2/itemBase/js/wxs/setPrice.wxs");
f_['./pages/item_v2/subPackages/components/giftPool/giftPool.wxml']['setPrice']();

f_['./pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml']={};
f_['./pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml']['setPrice'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml']['setPrice']();

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx24();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/common/grayscale/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="develop"===getApp().env?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action";exports.baseApi=e;exports.FUCTIONID_MAP={"/commodity/lbslocshop/getaddrtree":{functionId:"wm_detail_store_address_tree"},"/commodity/lbslocshop/getshoplistbyaddrid":{functionId:"wm_detail_store_near_stores"},"/commodity/notify/IsSupportOrder":{functionId:"wm_detail_is_support_order"},"/commodity/notify/GetReceiverInfo":{functionId:"wm_detail_get_usual_address"},"/commodity/notify/SubscribeStock":{functionId:"wm_detail_store_subscribe"},"/commodity/notify/StockOrder":{functionId:"wm_detail_store_order"},"/ware/price/getPriceInfo":{functionId:"ware_price_info"},"/ware/notify/getUserUsualAddress":{functionId:"wm_detail_get_usual_address"},"/commodity/notify/PriceOrder":{functionId:"wm_detail_priceorder"},"/commodity/skudescribe/get":{functionId:"wm_detail_getrealprice"},"/ware/event/FavCommAdd":{functionId:"wm_detail_fav_comm_add"},"/ware/notify/isSupportOrder":{functionId:"wm_detail_is_support_order"},"/commodity/notify/SubscribePrice":{functionId:"wm_detail_price_subscribe"},"/deal/mshopcart/addcmdy":{functionId:"deal_mshopcart_addCmdy"},"/address/getLocation":{functionId:"address_getLocation"},"/bases/yuyue/itemsubscribe":{functionId:"wm_detail_reservation"},"/pinbind/QueryPinStatus":{functionId:"queryPinStatus"}},exports.ANTI_SPIDER=["wm_detail_getrealprice","ware_price_info"],exports.PSIGN_APPID={wm_detail_getrealprice:"a532f",ware_price_info:"b1412",wm_detail_price_subscribe:"9f033",wm_detail_priceorder:"40902",wm_detail_store_address_tree:"85d4b",wm_detail_is_support_order:"6fc8c",wm_detail_get_usual_address:"b7a9f",wm_detail_store_order:"d0bf3",wm_detail_store_subscribe:"f66e6",wm_detail_fav_comm_add:"369f7",deal_mshopcart_addCmdy:"7e881",address_getLocation:"7b30b",wm_detail_reservation:"c1ed6",queryPinStatus:"ce19b"},exports.RISK_FINGER=["wm_detail_getrealprice","ware_price_info","wm_detail_price_subscribe","wm_detail_priceorder","wm_detail_store_address_tree","wm_detail_is_support_order","wm_detail_get_usual_address","wm_detail_store_order","wm_detail_store_subscribe","wm_detail_fav_comm_add","deal_mshopcart_addCmdy","address_getLocation"];
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/common/grayscale/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/common/grayscale/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.changeData={_grayList:[],get grayList(){return this._grayList},set grayList(t){this._grayList=t}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/common/grayscale/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/common/grayscale/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.get_trade_config=exports.login=exports.LOGIN_OPTIONS=void 0;var t=require("../../../../common/request/request.js"),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../../../common/login/loginv1.js")),n=require("../../../../common/visitkey"),r=e(require("../../../../libs/promise.min.js")),i=e(require("../../../../common/wxcontext")),u=require("./const.js"),c="golden-trade",s=exports.LOGIN_OPTIONS={loginColor:{biz:c},mode:"silent"};exports.login=o,exports.get_trade_config=function(){var e=function(e,o){t.request.get({url:u.baseApi,data:{functionId:"trade_config",appid:"wx_mp_item_second",body:JSON.stringify({bizType:"2",source:"abConfig",platform:i.default.isXCX?"2":"3",uuid:(0,n.checkVisitKey)(),extParam:{abModule:"detail_second"}}),loginType:1,loginWQBiz:c},channel:"http-direct"}).then(function(t){var n=t.body,r=(t.header,n);0==r.code?e(r):o(r)}).catch(function(e){var t=e.code;e.message,o(t)})};return new r.default(function(t,n){o.getLoginPromise(!!i.default.isXCX&&s).then(function(o){e(t,n)}).catch(function(o){e(t,n)})})};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/common/grayscale/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/common/grayscale/interface-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.interfaceList=["/deal/mshopcart/addcmdy","/address/getLocation"];
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/common/grayscale/interface-list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/common/js/util/getChannel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getChannel=void 0;var e=require("../../../../../common/fe_report/usability.js");exports.getChannel=function(){var a=void 0;return wx.getSystemInfo({success:function(s){var r=s.host;if(r&&r.appId)switch(r.appId){case"wxf0a80d0ac2e82aa7":a="qq";break;case"wx4706a9fcbbca10f2":a="qywx";break;case"wx64f9cf5b17af074d":a="qqbrowser";break;case"wx64b7714cflf64585":default:a="wx"}(0,e.umpBiz)({bizid:"3001",operation:"216",result:0,message:"appType="+a},10,!1),console.log("apptype",a,s)}}),!a&&(0,e.umpBiz)({bizid:"3001",operation:"216",result:1,message:"appType为空"},10,!1),a};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/common/js/util/getChannel.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/common/js/util/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(r){function e(t,r,e,n){var i=r&&r.prototype instanceof o?r:o,a=Object.create(i.prototype),c=new p(n||[]);return a._invoke=f(t,e,c),a}function n(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}function o(){}function i(){}function a(){}function c(t){["next","throw","return"].forEach(function(r){t[r]=function(t){return this._invoke(r,t)}})}function u(r){function e(o,i,a,c){var u=n(r[o],r,i);if("throw"!==u.type){var f=u.arg,h=f.value;return h&&"object"===(void 0===h?"undefined":t(h))&&m.call(h,"__await")?Promise.resolve(h.__await).then(function(t){e("next",t,a,c)},function(t){e("throw",t,a,c)}):Promise.resolve(h).then(function(t){f.value=t,a(f)},function(t){return e("throw",t,a,c)})}c(u.arg)}var o=void 0;this._invoke=function(t,r){function n(){return new Promise(function(n,o){e(t,r,n,o)})}return o=o?o.then(n,n):n()}}function f(t,r,e){var o=E;return function(i,a){if(o===j)throw new Error("Generator is already running");if(o===O){if("throw"===i)throw a;return d()}for(e.method=i,e.arg=a;;){var c=e.delegate;if(c){var u=h(c,e);if(u){if(u===S)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(o===E)throw o=O,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);o=j;var f=n(t,r,e);if("normal"===f.type){if(o=e.done?O:_,f.arg===S)continue;return{value:f.arg,done:e.done}}"throw"===f.type&&(o=O,e.method="throw",e.arg=f.arg)}}}function h(t,r){var e=t.iterator[r.method];if(e===g){if(r.delegate=null,"throw"===r.method){if(t.iterator.return&&(r.method="return",r.arg=g,h(t,r),"throw"===r.method))return S;r.method="throw",r.arg=new TypeError("The iterator does not provide a 'throw' method")}return S}var o=n(e,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,S;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=g),r.delegate=null,S):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,S)}function l(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function s(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function p(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(l,this),this.reset(!0)}function y(t){if(t){var r=t[L];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(m.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=g,r.done=!0,r};return n.next=n}}return{next:d}}function d(){return{value:g,done:!0}}var v=Object.prototype,m=v.hasOwnProperty,g=void 0,w="function"==typeof Symbol?Symbol:{},L=w.iterator||"@@iterator",x=w.asyncIterator||"@@asyncIterator",b=w.toStringTag||"@@toStringTag";r.wrap=e;var E="suspendedStart",_="suspendedYield",j="executing",O="completed",S={},k={};k[L]=function(){return this};var G=Object.getPrototypeOf,N=G&&G(G(y([])));N&&N!==v&&m.call(N,L)&&(k=N);var P=a.prototype=o.prototype=Object.create(k);i.prototype=P.constructor=a,a.constructor=i,a[b]=i.displayName="GeneratorFunction",r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===i||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,a):(t.__proto__=a,b in t||(t[b]="GeneratorFunction")),t.prototype=Object.create(P),t},r.awrap=function(t){return{__await:t}},c(u.prototype),u.prototype[x]=function(){return this},r.AsyncIterator=u,r.async=function(t,n,o,i){var a=new u(e(t,n,o,i));return r.isGeneratorFunction(n)?a:a.next().then(function(t){return t.done?t.value:a.next()})},c(P),P[b]="Generator",P[L]=function(){return this},P.toString=function(){return"[object Generator]"},r.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},r.values=y,p.prototype={constructor:p,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=g,this.done=!1,this.delegate=null,this.method="next",this.arg=g,this.tryEntries.forEach(s),!t)for(var r in this)"t"===r.charAt(0)&&m.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=g)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){function r(r,n){return i.type="throw",i.arg=t,e.next=r,n&&(e.method="next",e.arg=g),!!n}if(this.done)throw t;for(var e=this,n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n],i=o.completion;if("root"===o.tryLoc)return r("end");if(o.tryLoc<=this.prev){var a=m.call(o,"catchLoc"),c=m.call(o,"finallyLoc");if(a&&c){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(a){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return r(o.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&m.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=r&&r<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=r,o?(this.method="next",this.next=o.finallyLoc,S):this.complete(i)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),S},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),s(e),S}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;s(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:y(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=g),S}}}("object"===("undefined"==typeof module?"undefined":t(module))?module.exports:{});
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/common/js/util/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/components/itemPrice/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}Object.defineProperty(exports,"__esModule",{value:!0});var t=require("./store"),r=e(require("../../../itemBase/js/handler/userInfo.js")),i=e(require("../../../../../common/modal/modal")),a=require("../../js/util/util.js"),c={props:{info:{type:Object},extraPriceFlag:{type:Boolean},showGuide:{type:Boolean},showLinePrice:{type:Boolean},priceLayoutClass:{type:String},isJxQdxc:{type:Boolean},underTips:{type:Array},fanxian:{type:Object},afterDiscountPrice:{type:String},afterDiscountPrevText:{type:String},showJxNewStyle:{type:Boolean},fanColor:{type:String}},store:t.storeFn,watch:{info:function(){var e=this;if(this.data.info&&this.data.info.priceObj&&"sfpPrice"==this.data.info.priceObj.priorityPrice&&this.createSelectorQuery().select(".sfp_price_icon").boundingClientRect(function(t){if(t){var r=t.left+t.width/2-18;r>0&&e.triggerEvent("updateSfpArrowLeft",r)}}).exec(),this.data.info&&this.data.info.priceObj&&("nupPrice"==this.data.info.priceObj.priorityPrice||"sdnpPrice"==this.data.info.priceObj.priorityPrice)&&r.getPinStatus().then(function(t){var r=t.isDefault,i=t.isSwitch;r||i||(e.isNupPriceShow=!0),e.isNupPriceShow&&("nupPrice"==e.data.info.priceObj.priorityPrice?a.reporter.reportExposure("7418.32.31"):a.reporter.reportExposure("7418.32.33"))}),this.data.info&&this.data.info.priceObj&&"vdpPrice"==this.data.info.priceObj.priorityPrice){var t={};try{t=JSON.parse(this.data.info.priceObj.ext)}catch(e){console.error(e)}var i="";switch(parseInt(t&&t.VENDOR_MEMBER&&t.VENDOR_MEMBER.level)){case 5002:i="https://m.360buyimg.com/cc/jfs/t1/92840/19/10905/2079/5e21868fEb6666928/ab484e4e88ced651.png";break;case 5003:i="https://m.360buyimg.com/cc/jfs/t1/101652/3/10793/2121/5e2186b5Ee18a2992/bd7a58f0c3fc86e9.png";break;case 5004:i="https://m.360buyimg.com/cc/jfs/t1/96396/19/10821/2058/5e2186d8E9a39b258/d85c4b70b5a07a0c.png";break;case 5005:i="https://m.360buyimg.com/cc/jfs/t1/90596/33/10827/2109/5e2186efE91d61cd8/14775d2dc16c945b.png";break;default:i="https://m.360buyimg.com/cc/jfs/t1/95198/24/10865/3751/5e252210Ebdd44a44/522da3df0c7928da.png"}this.vdpPriceIcon=i}this.data.info&&this.data.info.priceObj&&"rpPrice"==this.data.info.priceObj.priorityPrice&&a.reporter.reportExposure("7418.32.35")}},methods:{showModalTips:function(e){var t=(Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset).type,r="",a="#3CC51F",c="";switch(t){case"specialPriceTip":r="近期浏览、关注过该商品或关联商品的用户，有可能被判定为该商品的优惠价专属用户。仅在商品展示“专属价”标签期间，用户能以低于京东价的专属价购买该商品。";break;case"samPriceTip":r="山姆会员店是沃尔玛旗下的高端会员制商店，将山姆会员卡与京东账号绑定后，即可在山姆会员商店官方旗舰店享受会员价购买商品",a="#E93B3D";break;case"stpPriceTip":r="学生价是京东针对完成认证的学生用户设置的优惠价，仅限已注册认证的京东校园用户可享受，其他用户无法享受。",a="#E9383D";break;case"nupPriceTip":c="什么是新人价？",r="新人价是京东针对部分商品设置的，一种低于常规价格的优惠价。<br>只有从未在京东购买过商品的新用户，才有机会在一定时间内享受多次新人价优惠。",this.$report("7418.32.32"),a="#E9383D";break;case"sdnpPriceTip":c="什么是首单新人价?",r="首单新人价是京东针对部分商品进行补贴，一种低于常规价格的优惠价。<br>只有从未在京东购买过商品的新用户，才有机会在首单享受新人价活动优惠。",this.$report("7418.32.34"),a="#E9383D";break;case"rpPriceTip":c="什么是重逢价？",r="重逢价是面向一段时间内没有登录使用过账号的京东用户提供的专属优惠价格，同一账号仅限享受一次。",this.$report("7418.32.36"),a="#E9383D"}this.isPingouXcx?r&&wx.showModal({title:"",content:r.replace("<br>",""),showCancel:!1,confirmColor:a}):i.show({title:c,content:r,align:"left",showCancel:!1,confirmText:"我知道了",confirmColor:"#E93B3D"})},showGwfxTips:function(){this.triggerEvent("showGwfxTips")},showDiscountLayer:function(){this.triggerEvent("showDiscountLayer")}}};exports.default=c;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/components/itemPrice/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/components/itemPrice/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.storeFn=void 0;var e=require("../../js/util/util");exports.storeFn=function(){return{state:{isPingouXcx:e.ENV.isPingouXcx,priceMark:"￥",isNupPriceShow:!1,vdpPriceIcon:""},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/components/itemPrice/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/components/wqDialog/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("./store"),e={props:{dialogOpt:{type:Object,default:function(){return{show:!1,title:"",type:"",specMsgArr:[],useNewStyle:!1,hideIcon:!1,hideClose:!1,selfIconCls:"",titleMsg:"",msg:"",mediumMsg:"",mediumMsgs:"",smallMsg:"",selfMsg:"",confirmBtnShareType:"",confirmBtnTxt:"",cancelBtnTxt:"",onConfirm:function(){},onCancel:function(){},isJxScene:!1,selfBtns:[]}}},onConfirm:{type:Function,default:function(){return function(){}}}},store:t.storeFn,created:function(){this.dialogOpt&&(this.setDialog(this.dialogOpt),this.setStoreByKey("show",this.dialogOpt.show))},watch:{dialogOpt:{handler:function(t){t&&(this.setDialog(t),this.setStoreByKey("show",t.show))},deep:!0}},methods:{setDialog:function(t){var e=this,s=[];t.cancelBtnTxt&&s.push({btnTxt:t.cancelBtnTxt,btnCls:t.btnCls||"btn_2",clickEvn:function(){e.close(),e.$emit("cancel")}}),t.confirmBtnTxt&&s.push({shareType:t.confirmBtnShareType,btnTxt:t.confirmBtnTxt,btnCls:t.btnCls||(this.isJxScene?"btn_1":"btn_1 jdxcx"),clickEvn:function(){"jxappcoupon"!=t.type&&e.close(),e.$emit("confirm")}}),this.setStoreByKey("dialog",{useNewStyle:t.useNewStyle,hideIcon:t.hideIcon,hideClose:t.hideClose,title:t.title,selfIconCls:t.selfIconCls,msg:t.msg,titleMsg:t.titleMsg,mediumMsg:t.mediumMsg,mediumMsgs:t.mediumMsgs,smallMsg:t.smallMsg,selfMsg:t.selfMsg,type:t.type,specMsgArr:t.specMsgArr,onCancel:t.onCancel,onConfirm:t.onConfirm,btns:s})},btnClick:function(t){var e=(t.xcxEvent||t).currentTarget.dataset.btnIndex;if(null!=e&&e>-1){var s=this.dialog.btns[e];s&&s.clickEvn&&(this.show&&s.closeAfterClick&&this.close(),"function"==typeof s.clickEvn?s.clickEvn():this.$emit(s.clickEvn+""))}},close:function(){this.setData({show:!1}),this.setStoreByKey("show",!1),this.$emit("childhide")}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/components/wqDialog/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/components/wqDialog/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){var e={state:{dialog:{},show:!1},actions:{setStoreByKey:function(t,o){e[t]=o}}};return e};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/components/wqDialog/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/constants/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.apiUrlMap=void 0;var t=require("../js/util/util");exports.apiUrlMap={itemInfo:t.ENV.isXcxEnv?"https://wqitem.jd.com/item/waview":"https://wqitem.jd.com/item/view2",qgItemInfo:"https://wq.jd.com/mitem/view?datatype=1",realStock:"https://c.3.cn/stock",mainVideo:"https://wq.jd.com/commodity/extension/getplayurl",alloverImg:"https://wq.jd.com/commodity/extension/alloverimg",eBook:"https://gw-e.jd.com/forBookCode/forBookCode_getBathEbookIdForJs.action",itemCheckFav:"https://wq.jd.com/fav/comm/FavManyCommQuery",itemAddFav:"https://wq.jd.com/fav/comm/FavCommAdd",itemDelFav:"https://wq.jd.com/fav/comm/FavCommDel",userThirdBuy:"https://wq.jd.com/mjgj/column/QueryUserThirdBuyUnactStatus",isNewUser:"https://wq.jd.com/userattribute/QueryIsNewUser",couponPool:"https://wq.jd.com/activepersistent/couponrecommend/queryuseractiveinfo",verifyAuthUrl:"https://wq.jd.com/vipplus/LoginBrigdeAuthName",obtainFreeCoupon:"https://wq.jd.com/activeapi/obtainjdshopfreecouponv2",verifyAuthUser:"https://wq.jd.com/vipplus/VerifyAuthUser",activeDraw:"https://wq.jd.com/active/active_draw",jxNewerActiveDraw:"https://wq.jd.com/pdc/sxst/draw",switchPin:"https://wq.jd.com/pinbind/switchAccount",jxAppCouponList:"https://wq.jd.com/activepersistent/couponrecommend/queryjxappvipcoupon",obtainjxAppCoupon:"https://wq.jd.com/activepersistent/couponrecommend/receivejxappvipcoupon",obtainfterDiscountCoupons:"https://wq.jd.com/pdc/sxst/multidraw",samCardStatus:"https://wq.jd.com/samclubmember/getcardstate",profitBelt:"https://wq.jd.com/bases/waistbandservice/newbelt",queryPinStatus:"https://wq.jd.com/pinbind/QueryPinStatus",btInfo:"https://wq.jd.com/commodity/btinfo/get",guessYouLike:"https://wq.jd.com/mcoss/reclike/getrecinfo",pinYouLike:"https://wq.jd.com/mcoss/data/get",usedWareRecommend:"https://used-api.jd.com/productRelation/ware/recommend",suitInfo:"https://c.3.cn/recommend",addressList:"https://wq.jd.com/deal/recvaddr/getrecvaddrlistV3",getVenderInfo:"https://wq.jd.com/mshop/BatchGetShopInfoByVenderId",shopCheckFav:"https://wq.jd.com/fav/shop/QueryOneShopFav",shopAddFav:"https://wq.jd.com/fav/shop/AddShopFav",shopDelFav:"https://wq.jd.com/fav/shop/DelShopFav",getShopGiftList:"https://wq.jd.com/shopbranch/QueryShopGiftList",getShopSignStatus:"https://wq.jd.com/shopbranch/QueryShopSignDraw",getShopActivityList:"https://wq.jd.com/fav_snsgift/QueryShopActive",drawShopActivityGift:"https://wq.jd.com/fav_snsgift/GiveShopGift",getAnswerList:"https://wq.jd.com/questionanswer/GetSkuQuestionListWeChat",wqToken:"https://wq.jd.com/pinbind/TokenRedirectForWxApp",detailImages:"https://wq.jd.com/commodity/introduction/get",globalNotice:t.ENV.isXcxEnv?"https://hk.jd.com/notice/getInfo.do":"https://www.jd.hk/notice/getInfo.do",specInfo:"https://yx.3.cn/service/info.action",specification:"https://wq.jd.com/commodity/itembranch/getspecification",addCart:"https://wq.jd.com/deal/mshopcart/addcmdy",addCardList:"https://wqjsf.jd.com/giftcardsoaCartService/addCart",checkChat:"https://chat1.jd.com/api/checkChat",isErshouSku:"https://wq.jd.com/commodity/ershou/GetSkuNumByUsed",isNewSku:"https://wq.jd.com/commodity/ershou/GetSkuByUsedSku",huanxinEnter:"https://hsapi.jd.com/urlM",addedService:"https://wq.jd.com/commodity/jdsbranch/get",feedList:"https://wq.jd.com/shopgroup_api_feed/GetSkuFeedList",cateCnName:"https://wq.jd.com/commodity/extension/getcatcnname",storeInfo:"https://wq.jd.com/commodity/extension/StoreInfo",valueAddedLocShops:"https://wq.jd.com/bases/valueaddedlocshop/hasvalueaddedlocshops",cashBack:"https://wq.jd.com/jdcashback/active/queryActive",addFamilyList:"https://wq.jd.com/commodity/wish/addsku",removeFamilyList:"https://wq.jd.com/commodity/wish/delsku",shopMemberCard:"https://wq.jd.com/commodity/extension/shopmember",getWantuanShareId:"https://wq.jd.com/pg_subsidy/wtuan/ShareFriend",itemIsReserved:"https://wq.jd.com/bases/yuyue/ItemIsReserved",newerTuanConfig:"https://storage.360buyimg.com/static-common/xcx_ppms/item_v2/ppms.pagev33036.jsonp",_specText:"https://storage.360buyimg.com/static-common/xcx_ppms/item_v2/ppms.pagev36194.jsonp",getNearLocShop:"https://wq.jd.com/commodity/lbslocshop/getnearlocshop",getShopAllAddr:"https://wq.jd.com/commodity/lbslocshop/getaddrtree",getShopListById:"https://wq.jd.com/commodity/lbslocshop/getshoplistbyaddrid",changelnglat:"https://api.m.jd.com/address/getLocation",getRealPrice:"https://pe.3.cn/prices/pcpmgets",ware_price_info:"https://beta-api.m.jd.com/ware/price/getPriceInfo",getCommentList:"https://wq.jd.com/commodity/comment/getcommentlist",getLimitBuyInfo:"https://wq.jd.com/commodity/jdsbranch/get",getRecommendDaojiaSku:"https://wq.jd.com/commodity/extension/recommenddaojiasku",pingouTuanStatus:"https://wq.jd.com/pingou_core/GetTuanStatus_UTF8",jxLiveTuanStatus:"https://wq.jd.com/jxlivetuan/GenPayInfo",pingouPrice:"https://wq.jd.com/pingou_api/getskusprice",pingouRecommendTuan:"https://wq.jd.com/pingou_core/GetIsNewUserSku",getNewerTuanSwitch:"https://wq.jd.com/jdcashback/active/queryActive",getCustomUrl:"https://wq.jd.com/commodity/bespoke/getpageurl"};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/constants/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/constants/ptag-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.EXP_DETAIL_INIT="7418.9.3",exports.EXP_DETAIL_MAINLOAD="7418.9.4",exports.VIEW_BUYING="7418.2.1",exports.VIEW_ADD_TO_CART="7418.2.2",exports.VIEW_GO_TO_CART="7418.2.3",exports.VIEW_GOODS_PROPERTY="7418.4.2",exports.VIEW_SELECT_COUNTS="7418.4.3",exports.VIEW_SUIT="7418.10.2",exports.VIEW_SUIT_ADD_TO_CART="7418.10.3",exports.DETAIL_NAME="7418.12.4",exports.DETAIL_SERVICE="7418.12.5",exports.EXP_VIEW_CAN_BUY="7418.9.1",exports.EXP_VIEW_CANNOT_BUY="7418.9.2",exports.VIEW_RETURN_HOME_EXP="7418.12.14",exports.VIEW_RETURN_HOME="7418.12.15",exports.VIEW_FOLD_GOODS="7418.4.1",exports.VIEW_FOLD_ADDR="7418.5.1",exports.VIEW_FOLD_PROMOTIONS="7418.6.1",exports.DETAIL_LOOK_SIMILAR_BUTTON_EXP="7418.12.16",exports.DETAIL_LOOK_SIMILAR_BUTTON="7418.12.17",exports.EXP_JX_LOOK_SIMILAR_BUTTON="7418.20.101",exports.CLICK_JX_LOOK_SIMILAR_BUTTON="7418.20.102",exports.DETAIL_STOCK_NOTICE_EXP="7418.12.18",exports.DETAIL_STOCK_NOTICE="7418.12.19",exports.DETAIL_EBOOK_PREVIEW_EXP="7418.12.27",exports.DETAIL_EBOOK_PREVIEW="7418.12.28",exports.DETAIL_MAIN_VIDEO_EXP="7418.12.29",exports.DETAIL_MAIN_VIDEO="7418.12.30",exports.DETAIL_ALLIMG_EXP="7418.12.31",exports.DETAIL_ALLIMG="7418.12.32",exports.DETAIL_3D_IMG_EXP="7418.12.47",exports.DETAIL_3D_IMG="7418.12.48",exports.DETAIL_NAV_TAB_EXP="7418.12.35",exports.DETAIL_NAV_TAB_GOODS="7418.12.36",exports.DETAIL_NAV_TAB_COMMENT="7418.12.37",exports.DETAIL_NAV_TAB_DETAIL="7418.12.38",exports.DETAIL_NAV_TAB_RECOMMEND="7418.12.39",exports.DETAIL_GLOBAL_SERVICE_EXP="7418.12.20",exports.DETAIL_GLOBAL_SERVICE="7418.12.21",exports.DETAIL_ANSWER_LIST_EXP="7418.12.22",exports.DETAIL_ANSWER_LIST="7418.12.23",exports.CLICK_ANSWER_FLOOR="7418.12.69",exports.DETAIL_ADDRESS_LAYER_EXP="7418.12.34",exports.DETAIL_ADDRESS_LAYER_ITEM="7418.12.33",exports.CLICK_HEADER_SHARE_BTN_PG="7418.16.87",exports.CLICK_SHARE_BTN_PG="7418.13.16",exports.DETAIL_SHARE_BTN="7418.12.40",exports.DETAIL_SHARE_BTN_2="7418.15.7",exports.DETAIL_SHARE_BTN_3="7418.15.8",exports.DETAIL_SHARE_BTN_4="7418.15.9",exports.DETAIL_SHARE_BTN_5="7418.15.10",exports.DETAIL_SHARE_TIP_EXP="7418.12.41",exports.DETAIL_SHARE_TIP_CLOSE="7418.12.42",exports.DETAIL_SHOP_CLICK="7001.1.274",exports.DETAIL_SHOP_EXP="7001.1.273",exports.DETAIL_APP_SHARE="7001.9.1",exports.DETAIL_SHARE_TO_FRIEND="7418.13.1",exports.DETAIL_SHARE_TO_FRIEND_2="7418.15.1",exports.DETAIL_SHARE_TO_FRIEND_3="7418.15.3",exports.DETAIL_SHARE_TO_FRIEND_4="7418.15.5",exports.DETAIL_SHARE_TO_FRIEND_5="7418.15.11",exports.DETAIL_SHARE_TO_TIMELINE="7418.13.2",exports.DETAIL_SHARE_BTN_SAVE="7418.13.3",exports.DEATIL_SHARE_SAVE_SUCCESS="7418.13.4",exports.DETAIL_SHARE_FROM_FRIEND="7418.13.5",exports.DETAIL_SHARE_FROM_FRIEND_2="7418.15.2",exports.DETAIL_SHARE_FROM_FRIEND_3="7418.15.4",exports.DETAIL_SHARE_FROM_FRIEND_4="7418.15.6",exports.DETAIL_SHARE_FROM_FRIEND_5="7418.15.12",exports.DETAIL_SHARE_FROM_TIMELINE="7418.13.6",exports.DETAIL_SHARE_LAYER_CLOSE="7418.13.11",exports.DETAIL_SHARE_DETAIL_LAYER_CLOSE="7418.13.12",exports.DETAIL_SHARE_PIC_SUCCESS="7418.13.9",exports.DETAIL_SHARE_PIC_FAIL="7418.13.10",exports.CLICK_JX_RIGHT_TOP_SHARE_BTN="7418.16.79",exports.CLICK_JX_SHARE_BTN="7418.16.80",exports.CLICK_JX_SHARE_PANNEL_HWQ_BTN="7418.16.81",exports.CLICK_JX_SHARE_PANNEL_SHARE_TO_FRIEND_BTN="7418.16.82",exports.CLICK_JX_SHARE_PANNEL_HB_BTN="7418.16.83",exports.CLICK_JX_SHARE_PANNEL_CLOSE_BTN="7418.16.84",exports.CLICK_JX_SHARE_PANNEL_STL_EXP="7418.16.88",exports.CLICK_JX_SHARE_PANNEL_STL_BTN="7418.16.89",exports.CLICK_JX_SHARE_PAGE_STL_EXP="7418.16.90",exports.CLICK_JX_SHARE_PAGE_STL_BTN="7418.16.91",exports.CLICK_JX_SHARE_PAGE_STL_FREXP="7418.16.92",exports.CLICK_JX_SHARE_PAGE_STL_CLICK="7418.16.93",exports.EXP_DETAIL_BUYING_SPREE_BTN="7536.1.1",exports.DETAIL_BUYING_SPREE_BTN="7536.1.2",exports.EXP_DETAIL_BUYING_SPREE_STOCK="7536.1.3",exports.EXP_DETAIL_SUBSCRIBE_BTN="7538.1.1",exports.DETAIL_SUBSCRIBE_BTN="7538.1.2",exports.EXP_DETAIL_SUBSCRIBE_SECKILL_BTN="7538.1.3",exports.DETAIL_SUBSCRIBE_SECKILL_BTN="7538.1.4",exports.MAIN_VIDEO_SHOW="7418.14.1",exports.MAIN_VIDEO_PLAY="7418.14.2",exports.MAIN_VIDEO_CANCEL_PLAY="7418.14.3",exports.MAIN_VIDEO_CHECKOUT_IMAGES="7418.14.4",exports.MAIN_VIDEO_DIALOG="7418.14.5",exports.MAIN_VIDEO_DIALOG_CANCEL="7418.14.6",exports.MAIN_IMAGE_CLICK="7418.14.13",exports.VIEW_COUPON="7418.7.2",exports.EXP_DETAIL_COUPON_AREA="7418.7.9",exports.CLICK_COUPON_FLOOR="7418.7.10",exports.EXP_DISCOUNT_COUPON="7418.7.3",exports.DETAIL_DISCOUNT_SUCC="7418.7.4",exports.DETAIL_COUPON_SUCC="7418.7.7",exports.DETAIL_COUPON_FAIL="7418.7.8",exports.EXP_COUPON_FLOOR_MM="7418.7.11",exports.EXP_COUPON_FLOAT_MM="7418.7.12",exports.CLICK_COUPON_FLOAT_MM="7418.7.13",exports.SUCC_COUPON_FLOAT_MM="7418.7.14",exports.EXP_COUPON_FLOAT_MMJT="7418.7.15",exports.CLICK_COUPON_FLOAT_MMJT="7418.7.16",exports.SUCC_COUPON_FLOAT_MMJT="7418.7.17",exports.EXP_DISCOUNT_FLOOR="7418.7.31",exports.CLICK_DISCOUNT_FLOOR="7418.7.30",exports.EXP_DETAIL_PROMOTION="7418.6.2",exports.EXP_DETAIL_PROMOTION_SEARCH="7418.6.5",exports.DETAIL_PROMOTION_SEARCH="7418.6.6",exports.EXP_DETAIL_EXCHANGE="7418.6.3",exports.DETAIL_EXCHANGE="7418.6.4",exports.EXP_DETAIL_GIFT_PROMOTION="7418.6.7",exports.DETAIL_GIFT_PROMOTION="7418.6.8",exports.EXP_DETAIL_SUIT="7418.6.9",exports.DETAIL_SUIT="7418.6.10",exports.DETAIL_TAB_INTRO="7418.3.2",exports.DETAIL_TAB_SPECS="7418.3.3",exports.DETAIL_TAB_AFTER_SALE="7418.3.4",exports.EXP_DETAIL_FOOTER_SHOP="7418.2.4",exports.DETAIL_FOOTER_SHOP="7418.2.5",exports.EXP_DETAIL_FOOTER_SERVICE="7418.2.6",exports.DETAIL_FOOTER_SERVICE="7418.2.7",exports.EXP_DETAIL_SHOP_FLOOR="7418.11.1",exports.DETAIL_SHOP_FANS="7418.11.2",exports.DETAIL_SHOP_ALL="7418.11.3",exports.DETAIL_GOTO_SHOP="7418.11.4",exports.EXP_DETAIL_SHOP_FAV="7418.11.5",exports.DETAIL_SHOP_FAV="7418.11.6",exports.EXP_DETAIL_SHOP_UNFAV="7418.11.7",exports.DETAIL_SHOP_UNFAV="7418.11.8",exports.EXP_DETAIL_FOOTER_SAM_BUY="7418.2.8",exports.DETAIL_FOOTER_SAM_BUY="7418.2.9",exports.EXP_DETAIL_SAM_BING="7418.2.10",exports.DETAIL_SAM_BIND="7418.2.11",exports.EXP_DETAIL_SAM_BUY="7418.12.3",exports.EXP_DETAIL_OPEN_PLUS="7418.12.1",exports.DETAIL_OPEN_PLUS="7418.12.2",exports.EXP_VIEW_COMMENTS="7418.8.1",exports.VIEW_COMMENT="7418.8.2",exports.VIEW_ENTRY_TOP="7418.8.12",exports.VIEW_ENTRY_BOTTOM="7418.8.13",exports.VIEW_ENTRY_TEXT="7418.8.14",exports.EXP_DETAIL_FOLD_COMMENT="7418.8.3",exports.DETAIL_FOLD_COMMENT="7418.8.4",exports.REVIEW_TAB_ALL="7418.8.5",exports.REVIEW_TAB_GOOD="7418.8.6",exports.REVIEW_TAB_MIDDLE="7418.8.7",exports.REVIEW_TAB_BAD="7418.8.8",exports.REVIEW_TAB_EXP="7418.8.9",exports.REVIEW_TAB_NEW="7418.8.10",exports.REVIEW_TAB_VEDIO="7418.8.11",exports.REVIEW_TAB_TAG="7418.8.15",exports.EXP_DETAIL_ITEM_FAV="7418.12.6",exports.DETAIL_ITEM_FAV="7418.12.7",exports.EXP_DETAIL_ITEM_UNFAV="7418.12.8",exports.DETAIL_ITEM_UNFAV="7418.12.9",exports.EXP_DETAIL_NAME_AD="7418.12.12",exports.DETAIL_NAME_AD="7418.12.13",exports.SKU_CHANGE="7418.12.49",exports.SHOP_CHANGE="7418.12.50",exports.EXP_FXG_ZY="7418.12.52",exports.CLICK_FXG_ZY="7418.12.53",exports.EXP_FXG_ZY_QY="7001.1.358",exports.CLICK_FXG_ZY_QY="7001.1.359",exports.EXP_FXG="7418.12.54",exports.CLICK_FXG="7418.12.55",exports.EXP_PLUS_TIP="7001.1.317",exports.CLICK_PLUS_TIP="7001.1.90",exports.EXP_PLUS_TIP_SHIYONG="7001.1.318",exports.CLICK_PLUS_TIP_SHIYONG="7001.1.319",exports.EXP_PLUS_TIP_JX="7001.4.3",exports.CLICK_PLUS_TIP_JX="7001.4.4",exports.EXP_PLUS_TIP_SHIYONG_JX="7001.4.54",exports.CLICK_PLUS_TIP_SHIYONG_JX="7001.4.55",exports.EXP_PLUS_PRICE="7001.1.320",exports.EXP_PLUS_PRICE_JX="7001.4.2",exports.EXP_ACT_BPHB="7418.18.1",exports.CLICK_ACT_BPHB="7418.18.2",exports.EXP_ACT_PTQQ="7418.18.3",exports.CLICK_ACT_PTQQ="7418.18.4",exports.EXP_LINE_PRICE="7001.1.326",exports.EXP_SIZE_GUIDE="7418.4.4",exports.CLICK_SIZE_GUIDE="7418.4.5",exports.SKU_FLOOR_VIEW="7418.4.6",exports.LAYER_SKU_TWO_CONFIRM_EXP="7418.4.9",exports.LAYER_SKU_TWO_CONFIRM_CLICK="7418.4.10",exports.EXP_CART_NO_NUM="137081.10.7",exports.EXP_CART_WITH_NUM="137081.10.8",exports.CLICK_CART_NO_NUM="137081.10.9",exports.CLICK_CART_WITH_NUM="137081.10.10",exports.EXP_NUP_TAG="138487.1.1",exports.EXP_NUP="138268.2.36",exports.EXP_EXPIRATION="7418.12.59",exports.GARMENT_COLOR_EXP="7418.4.12",exports.GARMENT_COLOR_ITEM_CLICK="7418.4.13",exports.GARMENT_COLOR_FOLD_CLICK="7418.4.14",exports.GWFX_TAG_EXP="7418.12.64",exports.COVER_REVIEW_EXP="7418.14.7",exports.COVER_REVIEW_CLICK="7418.14.8",exports.APP_LAUNCH_EXP="7418.21.1",exports.APP_LAUNCH_CLICK="7418.21.2",exports.APP_ACROSS_ITEM_LAUNCH_EXP="7418.21.7",exports.APP_ACROSS_ITEM_LAUNCH_CLICK="7418.21.8",exports.BOTTOM_APP_LAUNCH_EXP="7418.21.3",exports.BOTTOM_APP_LAUNCH_CLICK="7418.21.4",exports.BOTTOM_APP_ACROSS_ITEM_LAUNCH_EXP="7418.21.9",exports.BOTTOM_APP_ACROSS_ITEM_LAUNCH_CLICK="7418.21.10",exports.COMMENT_ASK_APP_LAUNCH_EXP="7418.21.5",exports.COMMENT_ASK_APP_LAUNCH_CLICK="7418.21.6",exports.COMMENT_ASK_APP_ACROSS_ITEM_LAUNCH_EXP="7418.21.11",exports.COMMENT_ASK_APP_ACROSS_ITEM_LAUNCH_CLICK="7418.21.12",exports.COMMENT_ASK_APP_LAUNCH_TOAST_EXP="7418.16.53",exports.COMMENT_ASK_APP_LAUNCH_TOAST_OPEN_CLICK="7418.16.54",exports.COMMENT_ASK_APP_LAUNCH_TOAST_VIEW_CLICK="7418.16.55",exports.COMMENT_ASK_APP_LAUNCH_TOAST_CLOSE_CLICK="7418.16.56",exports.STORE_INFO_EXP="7418.12.62",exports.STORE_INFO_CLICK="7418.12.63",exports.USED_GOODS_EXP="7418.19.1",exports.USED_GOODS_CLICK="7418.19.2",exports.EXP_JINGXUAN="7418.12.67",exports.CLICK_JINGXUAN_CHANNEL="7418.12.68",exports.ADDED_SERVICES_EXP="7418.4.15",exports.ADDED_SERVICES_CLICK="7418.4.16",exports.PG_ADDED_SERVICES_EXP="7418.16.65",exports.PG_ADDED_SERVICES_CLICK="7418.16.66",exports.ADDED_SERVICES_INTRO_ENTRY_CLICK="7418.16.67",exports.SHARE_SUCCESS="7145.8.23",exports.CLICK_NAV_GOODS="7418.16.23",exports.CLICK_NAV_DETAIL="7418.16.24",exports.CLICK_NAV_COMMENT="7418.16.25",exports.CLICK_NAV_REC="7418.16.26",exports.CLICK_SHARE_BTN="7418.16.29",exports.EXP_REC_TUAN="7418.16.1",exports.CLICK_TUAN="7145.8.12",exports.EXP_PLAY_WAY="7418.16.2",exports.CLICK_PLAY_WAY="7145.8.5",exports.CLICK_PRICE="7145.8.21",exports.CLICK_GOTO_TUAN="7145.8.1",exports.EXP_PROMO_FLOOR="7418.16.7",exports.CLICK_PROMO_ON="7418.16.8",exports.CLICK_PROMO_OFF="7418.16.9",exports.EXP_SKU_FLOOR="7418.16.10",exports.CLICK_SKU_FLOOR="7145.8.18",exports.EXP_ADDRESS_FLOOR="7418.16.12",exports.CLICK_ADDRESS="7418.16.13",exports.EXP_GUESS_YOU_LICK_FLOOR="7418.16.18",exports.CLICK_GUESS_YOU_LIKE_FLOOR_PG="7418.16.19",exports.CLICK_GUESS_YOU_LIKE_FLOOR="7418.35.1",exports.CLICK_GUESS_YOU_LIKE_MORE="7418.35.2",exports.CLICK_QUICK_NAV="7418.16.20",exports.CLICK_QUICK_NAV_MY_PINGOU="7418.16.21",exports.CLICK_QUICK_NAV_PINGOU="7418.16.22",exports.EXP_CONFIRM_BTN="7418.16.28",exports.CLICK_PINGOU_INDEX="7145.8.20",exports.CLICK_PINGOU_BOTTOM_TIP="7145.8.12",exports.EXP_PINGOU_SHARE_TIP="7418.12.57",exports.CLICK_PINGOU_SHARE_TIP="7418.12.58",exports.EXP_COMMON_BUY="7415.8.21",exports.EXP_START_TUAN="7415.8.1",exports.GOODS_RECOMMEND_CLICK="7418.13.13",exports.GOODS_RECOMMEND_PG_CLICK="7418.16.35",exports.SUCCESS_GOODS_RECOMMEND="7418.13.14",exports.SUCCESS_GOODS_RECOMMEND_PG="7418.16.36",exports.CLICK_PINGOU_ADD_TO_CART="7418.16.31",exports.CLICK_PINGOU_BUY="7418.16.32",exports.CLICK_GOTO_CART="7418.16.34",exports.EXP_FAMILY_ENTER_NOT_IN="7418.22.7",exports.CLICK_FAMILY_ENTER_NOT_IN="7418.22.8",exports.EXP_FAMILY_CONFIRM_ADD="7418.22.9",exports.CLICK_FAMILY_CONFIRM_ADD_ENTER="7418.22.10",exports.CLICK_FAMILY_CONFIRM_ADD_CLOSE="7418.22.11",exports.EXP_FAMILY_ENTER_IN="7418.22.12",exports.CLICK_FAMILY_ENTER_IN="7418.22.13",exports.EXP_FAMILY_CONFIRM_REMOVE="7418.22.14",exports.CLICK_FAMILY_CONFIRM_REMOVE_ENTER="7418.22.15",exports.CLICK_FAMILY_CONFIRM_REMOVE_CLOSE="7418.22.16",exports.EXP_FANXIAN_PRICE="7418.20.1",exports.EXP_FANXIAN_PRICE_I="7418.20.2",exports.EXP_BIPIN_NOTICE="7418.20.3",exports.EXP_BIPIN_BANNER="7418.20.4",exports.CLICK_BIPIN_BANNER_ICON="7418.20.116",exports.EXP_TUAN_RECOMMEND="7418.20.5",exports.EXP_FRIEND_TUAN_RECOMMEND="7418.20.52",exports.CLICK_FRIEND_TUAN_RECOMMEND="7418.20.53",exports.EXP_SINGLEBUG_ALERT="7418.20.6",exports.CLICK_SINGLEBUG_ALERT_CANCLE="7418.20.7",exports.CLICK_SINGLEBUG_ALERT_CONFIRM="7418.20.8",exports.EXP_GAOFAN_NOTICE="7418.20.21",exports.EXP_QUANFAN_NOTICE="7418.20.22",exports.EXP_FLOOR_DISCOUNT="7418.20.34",exports.CLICK_FLOOR_DISCOUNT="7418.20.35",exports.EXP_FLOOR_PROMOTE="7418.20.36",exports.EXP_FLOOR_DISCOUNT_ALL_PG="7418.20.128",exports.EXP_LAYER_COUPON_CANGET_PG="7418.20.127",exports.EXP_BELT_LANEWERTUAN="7418.20.23",exports.EXP_BELT_NEWERTUAN="7418.20.24",exports.EXP_BELT_GAOFAN="7418.20.25",exports.EXP_BELT_QUANFAN="7418.20.26",exports.EXP_BELT_BUTIE="7418.20.27",exports.EXP_ADDRESS_DELIVERY="7418.20.31",exports.EXP_ADDRESS_JDWULIU="7418.20.32",exports.EXP_ADDRESS_FREIGHT="7418.20.33",exports.CLICK_BANNER_ICON="7418.16.38",exports.EXP_PINGOU_ACTIVE_ENTRY="7418.16.43",exports.CLICK_PINGOU_ACTIVE_ENTRY="7418.16.44",exports.CLICK_PINGOU_WANFA="7418.20.42",exports.EXP_PINGOU_ACTIVE_ENTRY_NEW="7418.20.119",exports.CLICK_PINGOU_ACTIVE_ENTRY_NEW="7418.20.120",exports.EXP_JXAPP_EXCLUSIVE_FLOOR="7418.16.45",exports.EXP_JXAPP_EXCLUSIVE_FLOOR_FANXIAN="7418.16.46",exports.CLICK_JXAPP_EXCLUSIVE_FLOOR="7418.16.48",exports.EXP_JXAPP_EXCLUSIVE_LAYER_FANXIAN="7418.16.49",exports.CLICK_JXAPP_EXCLUSIVE_LAYER_BTN="7418.16.51",exports.EXP_PLUSZX_BANNER="7418.23.1",exports.EXP_PLUSZX_OPENTIP="7418.23.2",exports.CLICK_PLUSZX_OPENTIP="7418.23.3",exports.EXP_PLUSZX_OPENBTN="7418.23.4",exports.CLICK_PLUSZX_OPENBTN="7418.23.5",exports.EXP_PLUSZX_OPENBTN_GRAY="7418.23.6",exports.CLICK_PLUSZX_OPENBTN_GRAY="7418.23.7",exports.EXP_PLUSZXSHOP_BANNER="7418.23.20",exports.EXP_PLUSZXSHOP_OPENTIP="7418.23.21",exports.CLICK_PLUSZXSHOP_OPENTIP="7418.23.22",exports.EXP_PLUSZXSHOP_OPENBTN="7418.23.23",exports.CLICK_PLUSZXSHOP_OPENBTN="7418.23.24",exports.EXP_PLUSZXSHOP_OPENBTN_GRAY="7418.23.25",exports.CLICK_PLUSZXSHOP_OPENBTN_GRAY="7418.23.26",exports.EXP_NEWER_NOTUAN_BTN="7418.20.43",exports.CLICK_NEWER_NOTUAN_BTN="7418.20.44",exports.EXP_NEWER_KAITUAN_BTN="7418.20.50",exports.CLICK_NEWER_KAITUAN_BTN="7418.20.51",exports.EXP_OLDER_KAITUAN_BTN="7418.20.48",exports.CLICK_OLDER_KAITUAN_BTN="7418.20.49",exports.EXP_NEWER_NOTUAN_SINGLEBUY_ALERT="7418.20.45",exports.CLICK_NEWER_NOTUAN_SINGLEBUY_NOTUAN="7418.20.46",exports.CLICK_NEWER_NOTUAN_SINGLEBUY_SINGLE="7418.20.47",exports.CLICK_NEWER_NOTUAN_TIP="7418.20.91",exports.LAYER_SKU_CHANGE="7418.4.7",exports.LAYER_SKU_CLOSE="7418.4.8",exports.LAYER_SKU_TOW_CONFIRM="7418.4.10",exports.LAYER_SKU_COVER_VIEW="7418.4.11",exports.LAYER_SKU_COVER_VIEW_PINGOU="7418.16.33",exports.CLICK_JOIN_TUAN="7145.8.31",exports.CLICK_START_TUAN_CONFIRM="7145.8.27",exports.EXP_JXAPPZX="7418.20.70",exports.EXP_JXAPPZX_CREATETUAN_BTN="7418.20.62",exports.CLICK_JXAPPZX_CREATETUAN_BTN="7418.20.63",exports.EXP_JXAPPZX_JOINTUAN="7418.20.64",exports.CLICK_JXAPPZX_JOINTUAN="7418.20.65",exports.CLICK_SPJXAPPZX_BUY_BTN="7418.20.72",exports.CLICK_JXAPPZX_ADDCART_BTN="7418.20.83",exports.EXP_JXAPPNEWERZX="7418.20.155",exports.EXP_JXAPPNEWERZX_CREATETUAN_BTN="7418.20.147",exports.CLICK_JXAPPNEWERZX_CREATETUAN_BTN="7418.20.148",exports.EXP_JXAPPNEWERZX_JOINTUAN="7418.20.149",exports.CLICK_JXAPPNEWERZX_JOINTUAN="7418.20.150",exports.CLICK_JXAPPNEWERZX_BUY_BTN="7418.20.154",exports.EXP_JXAPPNEWERZX_KLTOAST="7418.20.151",exports.EXP_DRUG_CAN_NOT_BUY="7418.27.1",exports.EXP_DRUG_JUMP_HEALTHWXAPP_ALERT="7418.27.2",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_NOT="7418.27.3",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_OPEN="7418.27.4",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_SUCCESS="7418.27.5",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_FAIL="7418.27.6",exports.EXP_RETURN_FORM_HEALTHWXAPP="7418.27.7",exports.EXP_YJS_CAN_NOT_BUY="7418.27.8",exports.EXP_YJS_JUMP_HEALTHWXAPP_ALERT="7418.27.9",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_NOT="7418.27.10",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_OPEN="7418.27.11",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_SUCCESS="7418.27.12",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_FAIL="7418.27.13",exports.EXP_ARRIVAL_NOTICE_JX="7418.20.73",exports.CLICK_ARRIVAL_NOTICE_JX="7418.20.74",exports.EXP_MASK_YLTIP_1="7418.12.72",exports.EXP_MASK_YLTIP_3="7418.12.77",exports.CLICK_MASK_YLTIP_1="7418.12.73",exports.CLICK_MASK_YLTIP_3="7418.12.78",exports.EXP_MASK_BTN_1="7418.12.74",exports.EXP_MASK_BTN_2="7418.12.75",exports.EXP_MASK_BTN_3="7418.12.79",exports.EXP_MASK_BTN_4="7418.12.80",exports.CLICK_MASK_BTN_2="7418.12.76",exports.CLICK_MASK_BTN_4="7418.12.81",exports.EXP_SUYUAN_BANNER="7418.14.9",exports.CLICK_SUYUAN_BANNER="7418.14.10",exports.EXP_SUYUAN_ICON="7418.16.57",exports.CLICK_SUYUAN_ICON="7418.16.58",exports.CLICK_SUYUAN_VIDEO="7418.16.59",exports.EXP_ADDRESS_STOCK_STATE="7418.20.84",exports.EXP_ADDRESS_SERVICE_INFO="7418.20.85",exports.EXP_WAISTBAND="7418.30.1",exports.EXP_WAISTBAND_COMPOSE="7418.30.2",exports.CLICK_WAISTBAND_COMPOSE="7418.30.3",exports.EXP_WAISTBAND_COMPOSE_WITHPRICE="7418.30.4",exports.CLICK_WAISTBAND_COMPOSE_WITHPRICE="7418.30.5",exports.DETAIL_H5_TO_WXAPP="7001.21.10",exports.DETAIL_H5_TO_WXAPP_BOTTOM="37287.9.1",exports.EXP_BUTIE_OPEN_TUAN="7418.20.99",exports.CLICK_BUTIE_OPEN_TUAN="7418.20.100",exports.EXP_SEARCH_BAR="7418.31.1",exports.CLICK_SEARCH_BAR="7418.31.2",exports.EXP_MAIN_VIDEO="7418.20.54",exports.EXP_MAIN_VIDEO_PLAY="7418.20.55",exports.CLICK_MAIN_VIDEO_TAG="7418.20.59",exports.CLICK_IMG_TAG="7418.20.61",exports.EXP_ONLIVE_VIDEO_WINDOW="7418.20.86",exports.CLICK_ONLIVE_VIDEO_WINDOW="7418.20.87",exports.CLICK_ONLIVE_VIDEO_WINDOW_CLOSE="7418.20.88",exports.EXP_LIVE_REC_VIDEO="7418.14.18",exports.CLICK_LIVE_REC_VIDEO="7418.14.19",exports.PLAY_LIVE_REC_VIDEO="7418.14.20",exports.EXIT_LIVE_REC_VIDEO="7418.14.21",exports.EXP_GOTO_JDHEALTH_ORDER="7418.2.18",exports.CLICK_GOTO_JDHEALTH_ORDER="7418.2.19",exports.DETAIL_BOOK_AUTHOR_EXPO="7418.32.3",exports.DETAIL_BOOK_AUTHOR_CLICK="7418.32.4",exports.DETAIL_BIGOUMA_CLICK="7418.2.26",exports.DETAIL_YUYUEKANCHE_CLICK="7418.2.16",exports.DETAIL_CHONGYIN_CLICK="7418.2.14",exports.EXP_PLUSZX_YUYUE_BANNER="7418.23.27",exports.EXP_PLUSZX_YUYUE_STATE2="7418.23.29",exports.CLICK_PLUSZX_YUYUE_STATE2="7418.23.30",exports.EXP_PLUSZX_YUYUE_STATE4="7418.23.32",exports.CLICK_PLUSZX_YUYUE_STATE4="7418.23.33",exports.EXP_PLUSZX_YUYUE_OPENPLUS="7418.23.35",exports.CLICK_PLUSZX_YUYUE_OPENPLUS="7418.23.36",exports.EXP_BUTIE_BANNER_ICON="7418.20.103",exports.CLICK_BUTIE_BANNER_ICON="7418.20.104",exports.CLICK_DETAIL_PIC="7418.16.68",exports.EXP_LONGPRESS_DETAIL_PIC_PANNEL="7418.16.74",exports.CLICK_LONGPRESS_PANNEL_SHARE="7418.16.75",exports.CLICK_LONGPRESS_PANNEL_POSTER="7418.16.76",exports.CLICK_LONGPRESS_PANNEL_CANCEL="7418.16.77",exports.EXP_DETAIL_FOOTER_CUSTOMIZE="7418.2.20",exports.CLICK_DETAIL_FOOTER_CUSTOMIZE="7418.2.21",exports.EXP_JXVIP_NOVIP_ROW="7418.7.20",exports.CLICK_JXVIP_NOVIP_ROW="7418.7.21",exports.EXP_JXVIP_ISVIP_ROW="7418.7.22",exports.CLICK_JXVIP_ISVIP_ROW="7418.7.23",exports.CLICK_JXVIP_OPEN="7418.7.25",exports.EXP_JXVIP_GODCOUPON="7418.7.26",exports.CLICK_JXVIP_GODCOUPON="7418.7.27",exports.EXP_JXVIP_NORMALCOUPON="7418.7.28",exports.CLICK_JXVIP_NORMALCOUPON="7418.7.29",exports.JDSKU_EXP_JXVIP_NOVIP_ROW="7418.7.34",exports.JDSKU_CLICK_JXVIP_NOVIP_ROW="7418.7.35",exports.JDSKU_EXP_JXVIP_ISVIP_ROW="7418.7.36",exports.JDSKU_CLICK_JXVIP_ISVIP_ROW="7418.7.37",exports.JDSKU_EXP_JXVIP_OPEN="7418.7.38",exports.JDSKU_CLICK_JXVIP_OPEN="7418.7.39",exports.JDSKU_EXP_JXVIP_GODCOUPON="7418.7.40",exports.JDSKU_CLICK_JXVIP_GODCOUPON="7418.7.41",exports.JDSKU_EXP_JXVIP_NORMALCOUPON="7418.7.42",exports.JDSKU_CLICK_JXVIP_NORMALCOUPON="7418.7.43",exports.EXP_APP_COUPON_ROW="7617.2.5",exports.CLICK_APP_COUPON_ROW="7617.2.1",exports.EXP_APP_COUPON="7617.2.6",exports.CLICK_APP_COUPON="7617.2.2",exports.CLICK_APP_COUPON_USE="7617.2.9",exports.EXP_APP_COUPON_GET="7617.2.10",exports.CLICK_APP_COUPON_GET_OPENAPP="7617.2.11",exports.EXP_APP_COUPON_KL="7617.2.12",exports.EXP_JXNEWER_COUPON_TOAST_SEND="7418.20.111",exports.EXP_JXNEWER_COUPON_TOAST_DRAW="7418.20.112",exports.EXP_JXNEWER_COUPON_TOAST_LOGIN="7418.20.113",exports.CLICK_JXNEWER_COUPON_TOAST_LOGIN="7418.20.114",exports.EXP_JXNEWER_COUPON_BANNER_LOGIN="7418.20.107",exports.CLICK_JXNEWER_COUPON_BANNER_LOGIN="7418.20.108",exports.CLICK_JXNEWER_COUPON_POPUP="7418.20.115",exports.EXP_JXNEWER_COUPON_CANUSE="7418.20.129",exports.CLICK_JXNEWER_COUPON_CANUSE="7418.20.130",exports.EXP_LAYER_COUPON_CANUSE_PG="7418.7.18",exports.CLICK_LAYER_COUPON_CANUSE_PG="7418.7.19",exports.EXP_SERVICE_ROW_PG="7418.20.138",exports.CLICK_SERVICE_ROW_PG="7418.20.139",exports.CLICK_SERVICE_LAYER_INDUSTRYLINK_PG="7418.20.140",exports.CLICK_SERVICE_LAYER_FACVIDEO_PG="7418.20.141",exports.CLICK_SERVICE_LAYER_FACIMG_PG="7418.20.142",exports.CLICK_SERVICE_LAYER_QAIMG_PG="7418.20.146",exports.EXP_QP_BUY_BTN="7418.20.105",exports.CLICK_QP_BUY_BTN="7418.20.106",exports.EXP_QP_BUY_BTN_LOGIN="7418.20.109",exports.CLICK_QP_BUY_BTN_LOGIN="7418.20.110",exports.EXP_SEARCH_BAR_JX="7418.31.5",exports.EXP_CHOOSE_SHOP_BTN="7418.2.22",exports.CLICK_CHOOSE_SHOP_BTN="7418.2.23",exports.EXP_ITEM_TITLE_EXPAND_ICON="7418.20.117",exports.CLICK_ITEM_TITLE_EXPAND_ICON="7418.20.118",exports.EXP_ITEM_SIMILAR_POP_DIALOG="7418.12.88",exports.CLICK_ITEM_SIMILAR_CONFIRM_DIALOG="7418.12.89",exports.CLICK_ITEM_SIMILAR_CANCEL_DIALOG="7418.12.90",exports.CLICK_LOOK_BOTTOM_SHOP="7418.12.87",exports.EXP_WANTUAN_HELP_YAOQING="7418.40.1",exports.CLICK_WANTUAN_YAOQING="7418.40.2",exports.EXP_WANTUAN_HELP_CANTUAN="7418.40.3",exports.CLICK_WANTUAN_HELP_CANTUAN="7418.40.4",exports.EXP_WANTUAN_HELP_LAUNCHAPP="7418.40.5",exports.CLICK_WANTUAN_HELP_LAUNCHAPP="7418.40.6",exports.CLICK_WANTUAN_HELP_TOUCHMOVE="7418.40.7",exports.EXP_WANTUAN_ROW_YAOQING="7418.40.8",exports.CLICK_WANTUAN_BTN_CANTUAN="7418.40.11",exports.EXP_WANTUAN_BTN_LAUNCHAPP="7418.40.12",exports.CLICK_WANTUAN_BTN_LAUNCHAPP="7418.40.13",exports.EXP_WANTUAN_BTN_CANTUAN_TIP="7418.40.14",exports.EXP_WANTUAN_FRIEND_TOAST="7418.40.18",exports.CLICK_WANTUAN_FRIEND_TOAST="7418.40.19",exports.CLICK_WANTUAN_FRIEND_TOAST_CLOSE="7418.40.23",exports.JD_SHARE_FIREND="7418.13.19",exports.JD_SHARE_FIREND2="7418.13.20",exports.JD_SHARE_FROM_FIREND="7418.13.21",exports.JD_SHARE_FROM_TIMELINE="7418.13.22",exports.JD_SHARE_TIMELINE_LAND_EXP="7418.13.23",exports.JD_SHARE_TIMELINE_LAND_CLICK="7418.13.24",exports.JD_SHARE_TIMELINE_FROM_LAND="7418.13.25",exports.JD_SHARE_RIGHT_BTN_CLICK="7418.38.1",exports.JD_SHARE_FLOAT_FIREND_CLICK="7418.38.2",exports.JD_SHARE_FLOAT_FIREND_NO="7418.38.3",exports.JD_SHARE_FLOAT_FIREND_SP="7418.38.4",exports.JD_SHARE_FLOAT_FROM_FIREND="7418.38.5",exports.JD_SHARE_FLOAT_HB_CLICK="7418.38.6",exports.JD_SHARE_FLOAT_HB_SUCCESS="7418.38.7",exports.JD_SHARE_FLOAT_HB_FAILD="7418.38.8",exports.JD_SHARE_FLOAT_HB_SAVE="7418.38.9",exports.JD_SHARE_FLOAT_HB_SAVE_SUCCESS="7418.38.10",exports.JD_SHARE_FLOAT_HB_SAVE_FAILD="7418.38.11",exports.JD_SHARE_FLOAT_HB_CLOSE="7418.38.12",exports.JD_SHARE_FROM_HB_LONGTAP="7418.38.13",exports.JD_SHARE_FLOAT_HWTJ_CLICK="7418.38.14",exports.JD_SHARE_FLOAT_HWTJ_SUCCESS="7418.38.15",exports.JD_SHARE_FLOAT_CLOSE="7418.38.16",exports.EXP_ITEM_RANK="7418.36.1",exports.CLICK_ITEM_RANK="7418.36.2",exports.EXP_SSCARD_UNOPEN="7418.18.13",exports.EXP_SSCARD_OPENED="7418.18.14",exports.CLICK_SSCARD_UPOPEN="7418.18.15",exports.CLICK_SSCARD_OPENED="7418.18.16",exports.CLICK_NEW_SSCARD_UPOPEN={1:"7418.18.18",6:"7418.18.22",8:"7418.18.26",13:"7418.18.30"},exports.CLICK_NEW_SSCARD_OPENED={1:"7418.18.20",6:"7418.18.24",8:"7418.18.28",13:"7418.18.32"},exports.EXP_NEW_SSCARD_UNOPEN={1:"7418.18.17",6:"7418.18.21",8:"7418.18.25",13:"7418.18.29"},exports.EXP_NEW_SSCARD_OPENED={1:"7418.18.19",6:"7418.18.23",8:"7418.18.27",13:"7418.18.31"},exports.EXP_PINGOU_HUICHANG_ENTRY="7418.41.1",exports.CLICK_PINGOU_HUICHANG_ENTRY="7418.41.2",exports.CLICK_BACK_TO_TOP="7418.12.91",exports.EXP_BOTTOM_BTN_REGULAR_BUY="7418.2.28",exports.CLICK_BOTTOM_BTN_REGULAR_BUY="7418.2.29",exports.EXP_GIFT_PLUS_NO="7418.6.11",exports.CLICK_GIFT_PLUS_OPEN="7418.6.12",exports.EXP_GIFT_PLUS_YES="7418.6.13",exports.EXP_GIFT_MEMBER_NO="7418.6.14",exports.CLICK_GIFT_MEMBER_OPEN="7418.6.15",exports.EXP_GIFT_MEMBER_YES="7418.6.16",exports.EXP_GIFT_FANS_NO="7418.6.17",exports.CLICK_GIFT_FANS_OPEN="7418.6.18",exports.EXP_GIFT_FANS_YES="7418.6.19",exports.CLICK_GIFT_FOLD_OPEN="7418.6.20",exports.CLICK_GIFT_FOLD_COLSE="7418.6.21",exports.CLICK_LIVE_SECOND_KILL="7418.20.156",exports.EXP_BRAND_NEW_COUPON="7418.7.32",exports.CLICK_BRAND_NEW_COUPON="7418.7.33",exports.EXP_BRAND_VIP_COUPON_NOT_OPEN="7418.7.44",exports.EXP_BRAND_VIP_COUPON_OPEN="7418.7.45",exports.CLICK_BRAND_VIP_COUPON_OPEN="7418.7.46",exports.CLICK_BRAND_VIP_COUPON_DRAW="7418.7.47";
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/constants/ptag-constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/constants/ump-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../js/util/util.js"),i="1129"==getApp().scene,t={BIZ_ID_WQVUE:e.ENV.isPingouXcx?1307:1240,itemInfo:i?99:1,itemAddFav:4,itemDelFav:5,addCart:6,guessYouLike:7,suitInfo:8,couponList:9,addressList:11,addCardList:12,addedService:13,getLimitBuyInfo:14,pingouNewUser:19,getShopGoodsInfo:20,pingouTuanStatus:22,pingouPrice:23,getPinNum:24,pinYouLike:25,drawAfterDiscountCoupons:30,getWantuanShareId:31,jxLiveTuanStatus:32,organizeErr:101,mainImgFail:29,launchApp:2,importProduct:15},u={},o=e.ENV.isXcxEnv?t:u;exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/constants/ump-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/js/handler/action.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function n(e,t){var n=t||{},r=n.jdServices,o=void 0===r?[]:r,i=n.extServices,s=void 0===i?[]:i,u=n.ycServices,a=void 0===u?[]:u,c=n.homeBrs,l=void 0===c?[]:c,d={};if(a.length){var p=e.isVirtualSuit||e.isSuit?e.itemId||"":"",f=a.map(function(t){return[t.id,"","","","",e.skuId,p,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");f&&Object.assign(d,{yccommlist:f})}if(s.length){var m=s.map(function(t){return[t.id,"",e.buyNum||1,e.skuId,1===e.polyType?7:8,e.skuId,0==e.pid?"":e.pid,0].join(",")}).join("$");m&&Object.assign(d,{ybcommlist:m})}if(o.length){var g=e.isVirtualSuit||e.isSuit?e.itemId||"":"",h=o.map(function(t){return[t.id,"","","","",e.skuId,g,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");h&&Object.assign(d,{jdhscommlist:h})}if(l.length){var v=l.map(function(t){return[t.id,"",e.buyNum||1,e.skuId,1===e.polyType?7:8,e.skuId,0==e.pid?"":e.pid,"service:3"].join(",")}).join("$"),y=d.ybcommlist&&d.ybcommlist.split("$")||[],b=v.split("$")||[],x=y.concat(b).join("$");d.ybcommlist=x}return d}function r(e,t){var o=(0,g.getUserAddressID)();return new p.default(function(i,s){var u={},a=void 0;e.isRelated?a=e.skuid:t.skuId?a=t.skuId:e.sku&&(a=e.sku);var c=[a,e.shopid||"",e.buyNum||1,e.isRelated?"":a,e.isRelated?4:1,0,0];e.str&&c.push(e.str),e.services&&(u=n({skuId:a,polyType:e.isRelated?4:1,isSuit:!!e.isRelated,buyNum:e.buyNum},e.services));var l=d({scene:2,reg:1,type:e.type||0,commlist:c.join(","),locationid:o.split("_").slice(0,3).join("-"),t:Math.random()},u);h.get("3c_shop","").then(function(n){var o=n.id||"";o&&(l.shopid=o),v.addCart(l).then(function(n){var o=n.errId,u="";if("0"==o){var a=1*n.cart.mainSkuNum;2!=f.default.JD.cookie.get("wxapp_type")&&f.default.JD.cookie.set("cartNum",a,43200),i(a)}else"8968"==o?u="商品数量最大超过200":"8969"==o?u=n.errMsg||"加入失败，您的购物车已满":"13"==o?m.doLogin().then(function(){r(e,t).then(function(e){i(e)}).catch(function(e){var t=e.code,n=e.message;s({code:t,message:n})})}).catch(function(e,t){s({message:"用户未登录",code:13})}):u=n.errMsg||"添加失败，请稍后再试";u&&s({message:u,code:o})}).catch(function(e){var t=e.code,n=e.message;s({code:t,message:n})})})})}function o(){return v.verifyAuthUrl().then(function(e){return 0==e.retcode?p.default.resolve(e):p.default.reject({code:e.retcode})}).catch(function(e){var t=e.code,n=e.message;return p.default.reject({code:t,message:n})})}function i(e,t,n){var r={promoteArray:[],parallelPromote:[]};return new p.default(function(o,i){function s(e){switch(e){case-1:return"未注册";case 50:case 59:return"注册";case 56:return"铜牌";case 60:case 61:return"银牌";case 62:return"金牌";case 63:return"钻石";case 64:return"经销商";case 110:return"VIP";case 66:return"京东员工";case 88:case 103:case 104:case 105:return"钻石";case 90:return"企业";case 5001:case 5002:case 5003:case 5004:case 5005:return"店铺VIP";case 6010:return"PLUS试用";case 6020:return"PLUS正式";default:return"未知"}}if(!e.pis||!e.pis.length)return o(r);try{for(var u,a,c,l=e.pis,d={1:"会员特价",3:"限购",4:"京豆优惠购",6:"赠券",7:"赠京豆",9:"限制",10:"赠品",11:"封顶",15:"满减",16:"满送",17:"加价购",18:"满赠",19:"多买优惠",20:"团购",23:"跨店铺满免",29:"赠品池",36:"跨店铺满折",40:"促销",60:"换购",80:"PLUS赠品",81:"会员赠品",82:"粉丝赠品"},p=!1,f=0,g=l.length;f<g;f++)if(u=l[f],a=(u.pid||"").split("_"),!~(c=(u.etg||"").split(",")).indexOf("11"))for(var h in u)if((0,y.IsNum)(h)&&d[h])switch(function(){var o={pid:u.pid,key:h},i=u.adurl,l=d[h],f=(u[h]||"").replace(/(\.00|\.0[^\d])/g,""),g=~f.indexOf("!@@!")?f.split("!@@!"):[];if("1"==h){if(g.length>0){var b=~c.indexOf("16"),x=1*g[0];m.isLogin()?"1"==e.hit?(f="您享受"+s((~" 5001 5002 5003 5004 5005 ".indexOf(" "+x+" ")?1*e.vl:~" 6010 6020 ".indexOf(" "+x+" ")?1*e.pl:1*e.jl)||x)+"会员"+(b?"专享":"")+"价：￥"+g[1],!b||50!==x&&59!==x||(l="新人专享",f="您可享受新用户专享价：￥"+g[1])):f=b?"未知":"成为"+s(x)+"会员可享受会员价，最低￥"+g[1]+"起":f=b?"请登录 确认是否可享受该优惠":s(x)+"会员可享受会员价，最低￥"+g[1]+"起"}else f="未知";~f.indexOf("PLUS")&&(f="未知")}else if(["10","29","80","81","82"].includes(h)){if(!(f=(0,y.str2json)(g.length>0?g[0]:f))||!f.length)return f="未知","break";var I=f.filter(function(e){return e&&2===e.gt&&e.num>0});if(!y.ENV.isPingouXcx&&n&&n.isNewGift)if(["10","80","81","82"].includes(h)&&I.length>0){var P=g.length>0?" "+g.slice(1).join("，"):"（赠完为止）",k=I.reduce(function(e,t){return e+t.num},0);o.giftNew=!0,o.name=l,o.content=I,o.title="购买立享"+k+"件赠品"+P,o.color="80"===h?"gift-plus":"82"===h?"gift-fans":"gift-red",o.btn="","10"===h?o.name=u.customtag&&JSON.parse(u.customtag)[2]?"组套商品":o.name:m.isLogin()?"80"===h?(o.info="PLUS会员可享有“PLUS赠品”，但无法同时享有“赠品”","201"!==t&&"101"!==t&&(o.btn="btn-plus",o.btntxt="开通",o.title="开通PLUS，购买立享"+k+"件赠品"+P)):"81"===h?(o.info="品牌会员可享有“会员赠品”，但无法同时享有“赠品”",n&&n.venderId&&0===e.vl&&v.shopMemberCard(n.venderId).then(function(e){if(e&&0==e.errcode&&e.result&&e.result.oData){var t=e.result.oData.strShowTitle||"品牌";o.info=t+"会员可享有“会员赠品”，但无法同时享有“赠品”",e.result.oData.strOpenCardUrl&&(o.btn="btn-member",o.btntxt="注册",o.btnlink="https://wq.jd.com/pinbind/pintokenredirect?biz=ecard&url="+encodeURIComponent(""+e.result.oData.strOpenCardUrl),o.title="注册"+t+"会员，购买立享"+k+"件赠品"+P)}}).catch(function(){})):"82"===h?(o.info="店铺粉丝可享有“粉丝赠品”，但无法同时享有“赠品”",n&&n.venderId&&v.shopCheckFav(n.venderId).then(function(e){0==e.iRet&&1==e.state||(o.btn="btn-fans",o.btntxt="收藏",o.title="收藏店铺，购买立享"+k+"件赠品"+P)}).catch(function(){})):f="未知":(o.btn="btn-login",o.btntxt="登陆",o.title="登录查看资格")}else f="未知";else("10"===h||"80"===h)&&I.length>0?("10"===h&&u.customtag&&JSON.parse(u.customtag)[2]?o.name="组套商品":o.name=l,o.title=("80"===h?"PLUS会员购买即赠热销商品":"购买即赠热销商品")+I.length+"件"+(g.length>0?" "+g.slice(1).join("，"):"，赠完即止"),o.content=I):f="未知"}else if("15"==h||"23"==h||"36"==h){var S=(new Date).getTime();~c.indexOf({15:"4",23:"9",36:"14"}[h])&&(l={15:"跨店铺满减",23:"跨店铺满免",36:"跨店铺满折"}[h],f=1e3*u.st<S?"【"+l+"进行中】"+f:(0,y.formatTime)(new Date(1e3*u.st),"mm月dd日hh:ii")+"该商品参加"+l+"活动，"+f)}for(var j=0;j<c.length;j++)if(25==c[j]||26==c[j]||27==c[j]){var T=(new Date).getTime();l={25:"跨自营/店铺满减",26:"跨自营/店铺满免",27:"跨自营/店铺满折"}[c[j]],1e3*u.st<T?(u.customtag&&JSON.parse(u.customtag).mli&&(l=JSON.parse(u.customtag).mli),f="【"+l+"进行中】"+f):f=(0,y.formatTime)(new Date(1e3*u.st),"mm月dd日hh:ii")+"该商品参加"+l+"活动，"+f,p=!0;break}if("未知"!==f){if(o.name||(o.name=l,o.content=f),i||(o.sale=p),"15"==h||"23"==h||"36"==h);if(o.activityId=a[0]||"","3"==h){var O=u.customtag&&JSON.parse(u.customtag)||{};o.activityType=a[1]||"",o.price=O.p||""}else if("40"==h)return"9.5"!=(u.customtag&&JSON.parse(u.customtag)||{}).discount||"101"!=t&&"201"!=t||(o.isPlusNF=!0,r.parallelPromote.push(o)),"continue";o.content&&r.promoteArray.push(o)}}()){case"break":break;case"continue":continue}return o(r)}catch(e){return console.log("促销报错："+e),o(r)}})}function s(e){var t={promoteArray:[]};return new p.default(function(n,r){return e&&(e.limit_text&&(t.promoteArray.push({name:"PLUS限购",content:e.limit_text}),t.promoteArray.forEach(function(e){"限购"==e.name&&(e.content="非PLUS会员"+e.content)})),e.confine_text&&-1===t.promoteArray.findIndex(function(e){return"限制"==e.name})&&t.promoteArray.push({name:"PLUS限制",content:e.confine_text})),n(t)})}function u(e){var t={promoteArray:[]};return new p.default(function(n,r){if(!e||!e.title)return n(t);var o={name:"满额返券",content:e.title};return t.promoteArray=[o],n(t)})}function a(e){var t={promoteArray:[],promotePacks:[]};return v.suitInfo({skuId:e.skuId,jdCategory:e.jdCategory}).then(function(n){var r=n;if(!r||!r.suit||200!=r.suit.status||!r.suit.data)return t;for(var o,i=e.item||{},s=[],u=0,a=i.newColorSize.length;u<a;u++)if((o=i.newColorSize[u]).skuId==e.skuId)for(var c=1,l=Object.keys(i.saleProp).length;c<l;c++)s.push(o[c]);var d={name:"优惠套装",title:"",content:[]},p=[],f=0,m={type:0,sku:e.skuId,name:i.skuName,num:1,img:"https://img14.360buyimg.com/n4/"+e.focusImages[0],choose:s.join(" "),link:"",finalPrice:e.jdPrice},g=r.suit.data.packList,h={},v={},y={},b=[],x={},I={};if(!g||!g.length)return t;for(var P=0,k=g.length;P<k;P++)if(1!=(v=g[P]).suitType&&(v.packPrice=v.packPrice||{},y={},b=[],h=v.poolList,f=Math.max(f,v.baseSuitDiscount),y.reid=v.packId,y.price=v.packPromotionPrice.toFixed(2),y.dis=v.baseSuitDiscount.toFixed(2),y.mprice=(v.baseSuitDiscount+v.packPromotionPrice).toFixed(2),y.item=[m],!(y.dis<=0||y.price<=0||y.mprice<=0))){b.push(v.packId),b.push(e.skuId);for(var S=h.length,j=0;j<S;j++)if(1==(x=h[j]||{}).selectState){var T=(x.colorList||[]).filter(function(e){return e&&e.skuId}),O=T.length;if(!(O<1)){I=T[0],b.push(I.skuId),I.imgUrl="https://img14.360buyimg.com/n4/"+I.skuPicUrl;for(var L,_=[],N=0,w=x.saleNames.length;N<w;N++)L=x.saleNames[N],_.push(I[L]);y.item.push({type:1,sku:I.skuId,link:"",name:I.skuName,choose:_.join(" "),img:I.imgUrl,num:x.num,finalPrice:I.finalPrice,canChoose:O>1})}}y.cartid=b.join("_"),p.push(y)}return p.length<=0?t:(d.title="该商品有"+p.length+"款优惠套装",d.content=p,t.promoteArray=[d],t.promotePacks=r.suit.data,t)}).catch(function(e){return t})}function c(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments[1],n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=!1;return e.length?(e.forEach(function(e,t){"赠品"===e.name&&(r=!0)}),e.forEach(function(e,n){if("赠品"===e.name||"PLUS赠品"===e.name||"组套商品"===e.name){var o=e.content.map(function(e){return{img:e.mp,title:e.nm,num:e.num,sku:e.sid}}),i={hasGift:r,name:e.name,isPlus:!!t};"赠品"===e.name||"组套商品"===e.name?e.giftQueryStr=(0,y.querystring)({d:JSON.stringify(o),o:JSON.stringify(i)}):"PLUS赠品"===e.name&&(e.plusGiftQueryStr=(0,y.querystring)({d:JSON.stringify(o),o:JSON.stringify(i)}))}else("满减"==e.name||"满折"==e.name||"多买优惠"==e.name||"满赠"==e.name||"加价购"==e.name||"满送"==e.name||"跨店铺满折"==e.name&&!e.adurl||"跨店铺满减"==e.name&&!e.adurl||"跨店铺满免"==e.name&&!e.adurl)&&(e.sale=!0)}),e.forEach(function(e){var t=e.name;switch(t){case"PLUS赠品":case"会员赠品":case"粉丝赠品":e.sortIdx=1;break;case"赠品":case"组套商品":e.sortIdx=2;break;case"PLUS限购":e.sortIdx=3;break;case"限购":e.sortIdx=4;break;case"限制":case"PLUS限制":e.sortIdx=5;break;default:e.sortIdx=6}"PLUS限购"!=t&&"PLUS限制"!=t&&"PLUS赠品"!=t||(e.showPlusStyle=!0)}),e.sort(function(e,t){return e.sortIdx-t.sortIdx}),n.hidePlus&&(e=e.filter(function(e){return e&&!e.showPlusStyle})),e):[]}Object.defineProperty(exports,"__esModule",{value:!0});var l=function(){function e(e,t){var n=[],r=!0,o=!1,i=void 0;try{for(var s,u=e[Symbol.iterator]();!(r=(s=u.next()).done)&&(n.push(s.value),!t||n.length!==t);r=!0);}catch(e){o=!0,i=e}finally{try{!r&&u.return&&u.return()}finally{if(o)throw i}}return n}return function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),d=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e};exports.globalServiceOrganize=function(e){var t=[];if(!e||!e.iconInfoVoList||!e.iconInfoVoList.length)return p.default.resolve(t);for(var n=0;n<e.iconInfoVoList.length;n++){var r=(e.iconInfoVoList[n].title||"").replace(/(^\s*)|(\s*$)/g,""),o=(e.iconInfoVoList[n].content||"").replace(/(^\s*)|(\s*$)/g,"");r&&t.push({title:r,text:o})}return p.default.resolve(t)},exports.addCart=r,exports.getAddedService=function(e){var t=e.skuId,n=e.jdCategory,r=e.brandId,o=e.jdPrice,i=e.isSupportGift,s=e.isSupportYanbao,u=e.isSupportPackageJd;return v.addedService({skuId:t,jdCategory:n,brandId:r,jdPrice:o}).then(function(e){var t=[],n=e.errcode,r=e.bzsvc,o=void 0===r?[]:r,a=e.giftgou,c=[],l=[],d="保障服务",p="京东服务";return n||(o&&o.length>0&&(o[0]&&o[0].bindResponses&&o[0].bindResponses.length>0&&(1==o[0].type?(c=o[0].bindResponses,d=o[0].title||d):2==o[0].type&&(l=o[0].bindResponses,p=o[0].title||p)),o[1]&&o[1].bindResponses&&o[1].bindResponses.length>0&&(1==o[1].type?(c=o[1].bindResponses,d=o[1].title||d):2==o[1].type&&(l=o[1].bindResponses,p=o[1].title||p))),s&&c.length&&t.push(d),u&&l.length&&t.push(p),i&&a&&t.push("礼品包装")),console.log("##CS",t),{supportServicesStr:t.join("、"),baozhang:c,svcplus:l,baozhangTitle:d,svcplusTitle:p,giftgou:a}})},exports.verifyAuth=function(){return v.verifyAuthUser().then(function(e){return-1==e.retcode?p.default.reject({message:"系统错误"}):1!=e.status&&0==e.retcode||2==e.retcode||4==e.retcode?o().then(function(t){return 0==t.retcode&&(/^https:/.test(t.redirect)?e.url=t.redirect:/^http:/.test(t.redirect)?e.url=t.redirect.replace(/^http:/,"https:"):e.url="https:"+t.redirect),p.default.resolve(e)}).catch(function(t){return p.default.resolve(e)}):p.default.resolve(e)})},exports.verifyAuthUrl=o,exports.cashBack=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.isSpecialProcess,n=e.isCashBack,r=e.skuId,o={show:!1,peopleTotalStr:"",returnMoney:"",returnMoneyNum:0,rulesTitle:"",rulesContent:""};return n&&r&&!t?p.default.all([v.getPpmsData("_specText"),v.commonRequest({api:"cashBack",param:{sku:r}})]).then(function(e){var t=l(e,2),n=t[0],r=void 0===n?[]:n,i=t[1],s=i.retCode,u=i.list,a=void 0===u?[]:u;if(0!==s||!a||!a[0])return o;var c=a[0],d=c.people,p=void 0===d?0:d,f=c.groupReturnTotal,m=void 0===f?0:f,g=p||"";p>9999&&(g=parseFloat(p/1e4).toFixed(1)+"万");var h=parseFloat(m/100).toFixed(2),v="",y="";return m?((r=r.filter(function(e){return"gouwufanxian"===e.textId})).length&&(v=r[0].textTitle||"活动规则",y=r[0].textContent||""),o.show=!0,o.peopleTotalStr=g,o.returnMoney=h,o.returnMoneyNum=parseFloat(h||0),o.rulesTitle=v,o.rulesContent=y,o):void 0}).catch(function(e){return o}):p.default.resolve(o)},exports.avlCouponOrganize=function(e){if(!e.length)return[];var t=(0,y.deepExtend)(e),n=function(e){return e?parseFloat(parseFloat(e).toFixed(2).toString().replace(".00","")):0};return t.forEach(function(e,r){if(e.flag="1"==e.didget,3==e.couponstyle&&e.discountdesc&&e.discountdesc.info&&e.discountdesc.info.length>0&&(t[r].discountArr=[],e.discountdesc.info=e.discountdesc.info.sort(function(e,t){return parseFloat(e.discount)-parseFloat(t.discount)}),e.discountdesc.info.forEach(function(e){t[r].discountArr.push(n(10*parseFloat(e.discount)))}),e.discountdesc.info.length>1)){var o=[];e.discountdesc.info.forEach(function(e){o.push("满"+n(e.quota)+"元享"+n(10*parseFloat(e.discount))+"折")}),t[r].discountDesc=o.join(", ")}e.name||0!=e.couponKind||(e.name="全品类(特例商品除外)")}),t=t.sort(function(e,t){return(e.discountArr?1/(1-e.discountArr[0]/10):e.quota/e.discount)-(t.discountArr?1/(1-t.discountArr[0]/10):t.quota/t.discount)})},exports.getCouponPool=function(e){return v.couponPool(e).then(function(t){if(0!=t.ret||!t.prizes)return!1;var n=[];t.bingos&&t.bingos.length>0&&t.bingos.forEach(function(e){e.Level&&n.push(parseInt(e.Level))});var r=t.prizes.filter(function(e){var t=e.PrizeTime?e.PrizeTime.split(","):[],r=e.ConstraintTime?e.ConstraintTime.split(","):[],o=1==e.ValidType&&e.CouponTime?e.CouponTime.split(","):[],i=e.DiscountQuota?e.DiscountQuota.split(","):[],s=(new Date).getTime();return e&&0==e.Status&&e.Level&&i&&i.length>1&&t.length>1&&1e3*parseFloat(t[0])<=s&&1e3*parseFloat(t[1])>=s&&(2==e.ValidType||o.length>1&&1e3*parseFloat(o[1])>=s)&&r.length>1&&1e3*parseFloat(r[0])<=s&&1e3*parseFloat(r[1])>=s&&!~n.indexOf(parseInt(e.Level))});return!(r.length<=0)&&((r=r.slice(0,3)).sort(function(e,t){return parseInt(e.Level)-parseInt(t.Level)}),r=r.map(function(t){var n=t.DiscountQuota?t.DiscountQuota.split(","):[],r={0:1,1:0,2:2},o={roleId:e+"-"+t.Level,key:"couponPool",quota:n[1],discount:n[0],name:"全品类(特例商品除外)",couponType:t.Vender?r[t.Vender]:1};if(1==t.ValidType){var i=t.CouponTime.split(","),s=void 0;i.length>1&&(s=(0,y.formatTimeSimple)(new Date(1e3*parseFloat(i[0]))),o.timeDesc=s.year+"."+parseInt(s.month)+"."+parseInt(s.day)+" "+s.hour+":"+s.min,s=(0,y.formatTimeSimple)(new Date(1e3*parseFloat(i[1]))),o.timeDesc+=" - "+s.year+"."+parseInt(s.month)+"."+parseInt(s.day)+" "+s.hour+":"+s.min)}else o.timeDesc="自领取后"+t.CouponTime+"天内有效";return o}))}).catch(function(e){return!1})},exports.promoteOrganize=function(e){var t=e.promov2,n=e.plusInfo,r=e.bankpromo,o=e.plusFlag,d=e.promoteObj,f=void 0===d?{}:d,m=e.extObj,g=void 0===m?{}:m,h=e.promoteOutTagArr,v=void 0===h?[]:h,y=[i(t,o,g),s(n),u(r)];return g.hideSuit||y.push(a(f)),p.default.all(y).then(function(e){var t=l(e,4),n=t[0],r=void 0===n?{}:n,o=t[1],i=void 0===o?{}:o,s=t[2],u=void 0===s?{}:s,a=t[3],d=void 0===a?{}:a,p=c([].concat(r.promoteArray||[],i.promoteArray||[],u.promoteArray||[],d.promoteArray||[]),f.isPlus,g)||[],m=r.parallelPromote,h=d.promotePacks;return{promote:p.map(function(e){return e.pid&&v.forEach(function(t){t.pid==e.pid&&(e.outTags=t.outTags)}),e}),parallelPromote:m,promotePacks:h}}).catch(function(e){})},exports.couponOrganize=function(e,t){if(!e||!e.length)return[];var n=[],r=function(e){return(10*Number(e)).toFixed(1).replace(/\.0+$/,"")};return e.forEach(function(e){var o="",i="109-1"==e.userLabel;i?o="新人券"+e.quota+"减"+e.discount:e.discountArr?o=e.discountArr.length>1?e.discountArr.join("/")+"折":"满"+e.discountdesc.info[0].quota+"享"+e.discountArr[0]+"折":(o=28==e.couponstyle?"每满"+e.quota+"减"+e.discount:2==e.couponType?e.discount+"元运费券":0==e.couponType?e.discount+"元京券":"满"+e.quota+"减"+e.discount,e.Vender&&2==e.Vender&&(o="免邮券"));var s=!("1"!=e.didget&&!e.flag),u=1*e.discount,a=1*e.quota,c=void 0,l=void 0,d=void 0;0===e.couponType?(c="bg_jing",l="京券"):1===e.couponType?(c="bg_dong",l="东券"):2===e.couponType&&(c="bg_yun",l="运费券"),2!==e.couponKind&&3!==e.couponKind||(l="店铺"+l),211!=e.businessLabel&&212!=e.businessLabel||(l="京享礼金券");var p=void 0,f=void 0;y.ENV.isPingouXcx&&("108-1"==e.userLabel?(p=!0,d="省钱卡专享",c="bg_jxcard"):"108-2"==e.userLabel&&(p=!0,f=!0,d="省钱卡专享",c="bg_jxcard bg_jxcard_gold"));var m=e.couponstyle,g=e.timeDesc,h=e.discountdesc&&e.discountdesc.info,v=void 0,x=void 0,I=void 0,P=28==m&&1==e.couponKind&&204==e.businessLabel;h&&(v=h.map(function(e){return{discount:r(e.discount),quota:e.quota}}).sort(function(e,t){return e.discount-t.discount}),x=h.length>1?v.map(function(e){return e.discount}).join("/")+"折":"满"+h[0].quota+"享"+r(h[0].discount)+"折",I=e.discountdesc.high?"最高可减"+ +e.discountdesc.high+"元":"",y.reporter.reportExposure(28==m?b.EXP_COUPON_FLOOR_MM:b.EXP_DISCOUNT_COUPON));var k=!y.ENV.isPingouXcx&&107==e.userLabel,S=k&&1==e.getNewTips&&!e.didGet;S?y.reporter.reportExposure(b.EXP_BRAND_VIP_COUPON_NOT_OPEN):k&&y.reporter.reportExposure(b.EXP_BRAND_VIP_COUPON_OPEN),n.push({desc:o,money:u,limit:a,time:g,desc1:0==a?"":28==m?"每满"+a+"元可减":"满"+a+"元可用",desc2:e.name,key:e.key,couponKey:e.couponKey,couponId:e.couponId,token:e.token,roleId:e.roleId,didGet:s,type:c,typeName:l,style:m,couponFlag:p?"jxviplabel":"couponPool"==e.key?t||e.prizeType:"",couponLabel:d,couponKind:e.couponKind,batchId:e.batchId,descDiscount:v,descDiscount1:x,descDiscount2:I,isJt:P,isJxVipGodCounpon:f,isFans:104==e.userLabel,isFamilyAccountOnly:105==e.userLabel,isBrandNew:112==e.userLabel,isBrandVip:k,brandOpen:S,isJxNewer:i,from:e.from,newuser_limit:e.newuser_limit,channel_limit:e.channel_limit})}),n},exports.jxviplabelOrganize=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],n=[],r=e.isVIP,o=e.notVipCouponLabel,i=void 0===o?{}:o,s=e.itemLabelText,u=e.couponLabelText,a=i.discountText,c=i.couponTypeText,l=i.useRangeText,d=i.useQuotaText,p=i.openCardText,f=1==r,m="",g="";return s&&a&&!t&&(m="jxviplabel",g=s),!f&&a&&!t&&n.push({didGet:!1,key:"jxviplabel",roleId:"jxviplabel",couponFlag:u&&"jxviplabel",couponLabel:u,type:"bg_jxcard bg_jxcard_gold",desc1:d,desc2:l,typeName:c,drawText:p,money:a,nonVip:!0}),{ret:n,isJxVip:f,flagText:g,flag:m}},exports.getCouponFormGuide=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t={counpons:[],activeCoupons:[]},n=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:[]).map(function(e){return[e.batchId,e.couponId||""].join("_")});return t.activeCoupons=e.filter(function(e){return n.includes([e.batchId,e.couponId||""].join("_"))}),t.counpons=e.filter(function(e){return!n.includes([e.batchId,e.couponId||""].join("_"))}),t},exports.getPromoteFormGuide=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t={promote:[],activePromotes:[]},n=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:[]).map(function(e){return e.pid});return t.activePromotes=e.filter(function(e){return n.includes(e.pid)}),t.promote=e.filter(function(e){return!n.includes(e.pid)}),t};var p=t(require("../../../../../libs/promise.min.js")),f=t(require("../../../../../common/wxcontext.js")),m=e(require("../../../../../common/login/loginv1")),g=require("../../../../../common/userinfo_wqvue"),h=e(require("../../../../../common/localStorage.js")),v=e(require("../model/baseModel.js")),y=require("../util/util.js"),b=e(require("../../constants/ptag-constants"));
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/js/handler/action.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/js/handler/userInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:521194460,t={isDefault:!1,isPerfect:!1,isBind:!1,isSwitch:!1,url:""};return o.ENV.isMEnv?r.default.resolve(t):i.queryPinStatus(e).then(function(e){if(e&&0===e.errcode){var n=e.state;t.isDefault=1===n||2===n,t.isPerfect=1===n,t.isBind=2===n||4===n,t.isSwitch=3===n&&1===e.defaultFlag,t.url=e.url,t.json=e}return t}).catch(function(e){var t=e.code,n=e.message;return r.default.reject({code:t,message:n})})}function s(e,t){return i.switchPin({expectPin:(0,a.base64encode)(encodeURIComponent(e)),rurl:t}).then(function(e){return 0==e.retcode?r.default.resolve({code:0,message:"切换成功"}):r.default.reject({code:e.retcode,message:e.errmsg})}).catch(function(e){var t=e.code,n=e.message;return r.default.reject({code:t,message:n})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPinStatus=n,exports.checkPinStatus=function(e){var t=2==c.default.JD.cookie.get("wxapp_type"),i=e.loginText||"您当前登录的是临时账号，为了您的资产安全，请先登录京东账号",a=e.switchText||"您当前登录的是临时账号，为了您的资产安全，先切换至您的京东账号",l=e.sceneId||(t?"711394781":"521194460"),d=e.pageUrl||"/pages/item_v2/detail/detail",f=e.skuId,m=e.instance||this;return new r.default(function(e,t){n().then(function(n){var r=n.json,p=void 0===r?{}:r;1==p.defaultFlag?1==p.state||2==p.state||4==p.state?c.default.showModal({title:"温馨提示",content:i,showCancel:!0,confirmText:"去登录",confirmColor:"#E93B3D",success:function(e){e.confirm&&(0,o.gotoUrl)(m,{xcx:{url:"/pages/my_pages/accountv2/index",params:{returnUrl:encodeURIComponent("/pages/item_v2/detail/detail?sku="+f),sceneid:l,ptag:"138268.6.21",navBackType:"navigateBack"}},h5:{}})},fail:function(){t({status:!1})}}):3==p.state&&c.default.showModal({title:"温馨提示",content:a,showCancel:!0,confirmText:"去切换",confirmColor:"#E93B3D",success:function(t){if(t.confirm){var n=p.pinList&&p.pinList[0]||"";s(n,d+"?sku="+f).then(function(t){e({status:!0,pin:n})}).catch(function(e){u.show({icon:"none",content:e&&e.message||"切换失败，请稍后重试",page:m})})}},fail:function(){t({status:!1})}}):e({status:!0,pin:p.pin||""})}).catch(function(e){t({status:!1,message:e.message||""})})})},exports.queryIsNewUser=function(){var e=0;return i.isNewUser().then(function(t){return"0"==t.retcode&&t.isNewUser&&(e=t.isNewUser),e})},exports.getSamCardStatus=function(){return i.samCardStatus().then(function(e){var t={};return"0"==e.retcode&&(t.isBind=1==e.sam_is_bind,t.isCardMember=1==e.sam_card_status,t.bindType=e.sam_binding_type),t})};var r=t(require("../../../../../libs/promise.min.js")),i=e(require("../model/baseModel.js")),a=require("../../../../../common/base64/base64"),o=require("../util/util.js"),c=t(require("../../../../../common/wxcontext")),u=e(require("../../../../../common/toast/toast.js"));
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/js/handler/userInfo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/js/model/baseModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function n(e){return new i.default(function(t,n){v.interfaceList.push("/pinbind/QueryPinStatus"),j(e).then(t).catch(n)})}function r(e,t){return console.log("getShopRealPrice"),(0,a.commonFetch)({api:"getRealPrice",param:{skuids:e,origin:"5",area:(0,m.getUserAddressID)(),source:"wxsqitemsou",ext:"11",pin:encodeURIComponent((0,m.gUserData)().pin),t:Math.random()+"",storeid:t}}).then(function(e){var n=e.body;return n[0].storeid=t,n},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})}function o(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩")}function c(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments[1],n=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],r=[],o=[];e.forEach(function(e){var t=e.key,n=e.roleId,c=e.couponKey,a=e.token;if("couponPool"==t){var i=n.split("-")||[];r.push({active:i.slice(0,i.length-1).join("-"),level:1*i[i.length-1],couponkey:c,token:a})}else o.push({ruleid:1*n,couponkey:t,token:a})});var a={url:u.apiUrlMap.obtainfterDiscountCoupons,method:"POST",data:{source:"shangxiang",ispg:1,skuid:t,activeinfo:JSON.stringify(r),couponinfo:JSON.stringify(o)},channel:"http-direct"};return f.default.drawAfterDiscountCoupons&&(a.ump={bizId:f.default.BIZ_ID_WQVUE,opId:f.default.drawAfterDiscountCoupons}),(0,g.request)(a).then(function(r){var o=r.body;return n&&o&&2==o.ret?l.doLogin().then(function(){return c(e,t,!1)}):o},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getItemInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.sku,n=e.url,r=e.isInit,o=e.key,c=e.fckr,u=e.urlParams;if(n){var s=(0,d.createURL)((n.indexOf("https:")<0?"https:"+n:n).replace("&areaid=&","&"),{datatype:"1",areaid:(0,m.getAddress)().areaId});return(0,a.commonFetch)({apiUrl:s}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})}var p={sku:t,callback:"skuInfoCB",cgi_source:d.ENV.isXcxEnv?"xcx":"item",areaid:(0,m.getAddress)().areaId,fckr:c};o&&(p.key=encodeURIComponent(o)),r||(p.datatype="1");var f=getCurrentPages(),g=f[f.length-1];g&&g.visitedSku&&g.visitedSku[t]&&(p.t=Math.random()+"");var h=u||g&&g.$query;if(h){var v=h.activeid,y=h.tuanid,b=h.topLiveId,j=h.shareid,x=h.liveMSTuanId;v&&y&&(p.activeid=v,p.tuanid=y),b&&r&&(p.topLiveId=b),x&&(p.liveMSTuanId=x),r&&j&&(p.shareid=j)}if(r){var k=getApp().systemInfo;p.device_type=k.model}var C=function(){return(0,a.commonFetch)({api:h&&"1"==h._miao&&"wxav3"==h._from?"qgItemInfo":"itemInfo",param:p,isNeedLogin:!0,dontLoginBefore:!0,loginFailContinue:!0,returnCode:"bizRetCode",loginCode:"13",cacheExcludeParamKeys:["datatype"]}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})};return l.getLoginPromise({mode:"silent"}).then(C,C)},exports.realStock=function(e){var t=e.skuId,n=e.venderId,r=e.jdCategory;return(0,a.commonFetch)({api:"realStock",param:{skuId:t,venderId:n,cat:r.join(","),area:(0,m.getAddress)().areaId,extraParam:'{"originid":"3"}',buyNum:"1",ch:"5",callback:"getStockCallback",t:Math.random()+""},encoding:"GBK"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.realPrice=function(e){return(0,a.commonFetch)({api:"getRealPrice",param:{skuids:e,origin:"5",area:(0,m.getUserAddressID)(),source:"wxsqitemsou",ext:"11",pin:encodeURIComponent((0,m.gUserData)().pin),t:Math.random()+""}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getMainVideo=function(e){return(0,a.commonFetch)({api:"mainVideo",param:{vid:e,type:1}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getAlloverImg=function(e){return(0,a.commonFetch)({api:"alloverImg",param:{skuid:e}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getEBook=function(e){return(0,a.commonFetch)({api:"eBook",param:{bookCode:e,callback:"eBook_Cb"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getItemFav=function(e,t){return(0,a.commonFetch)({api:"itemCheckFav",param:{commId:e,shopId:t||0}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.itemAddFav=function(e,t){return(0,a.commonFetch)({api:"itemAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,shopId:t||0,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.itemDelFav=function(e,t){return(0,a.commonFetch)({api:"itemDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,shopId:t||0,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.profitBelt=function(e){var t=e.skuId,n=e.isCanUseDQ,r=e.isCanUseJQ,o=e.isOverseaPurchase,c=e.jdCategory3,u=e.venderId,d=e.tagId;return(0,a.commonFetch)({api:"profitBelt",param:{search:[t,"0"==n?"0":"1","0"==r?"0":"1",o>0?"1":"0",c,u||0,d].join("_")}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.activeDraw=function(e){var t=e.active,n=e.level;return(0,a.commonFetch)({api:"activeDraw",isNeedLogin:!0,returnCode:"ret",loginCode:"2",param:{ext:"hj:x",active:t,level:n,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.jxNewerActiveDraw=function(e){var t=e.active,n=e.level;return(0,a.commonFetch)({api:"jxNewerActiveDraw",isNeedLogin:!0,returnCode:"retcode",loginCode:"2",param:{source:"shangxiang",active:t,level:n,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.userThirdBuy=function(){return(0,a.commonFetch)({api:"userThirdBuy",param:{}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.couponPool=function(e){return(0,a.commonFetch)({api:"couponPool",param:{active:e,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.obtainFreeCoupon=function(e){var t=e.sceneid,n=e.key,r=e.roleid;return(0,a.commonFetch)({api:"obtainFreeCoupon",isNeedLogin:!0,returnCode:"code",loginCode:"1000",param:{hj:"x",scene:t,key:n,roleid:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.jxAppCouponList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.active,n=e.level;return(0,a.commonFetch)({api:"jxAppCouponList",param:{active:t,level:n,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.obtainjxAppCoupon=function(e){var t=e.active,n=e.level;return(0,a.commonFetch)({api:"obtainjxAppCoupon",param:{active:t,level:n,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"retcode",loginCode:"2"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.verifyAuthUser=function(){return(0,a.commonFetch)({api:"verifyAuthUser",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{callback:"verifyAuth"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.verifyAuthUrl=function(){return(0,a.commonFetch)({api:"verifyAuthUrl",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{scene:"weixin",bussinessType:"535",rurl:"/pages/item_v2/detail/detail"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.switchPin=function(e){var t=e.expectPin,n=e.rurl;return(0,a.commonFetch)({api:"switchPin",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{expectPin:t,fromtype:"x",sceneid:"521392394",atk:9,rurl:n,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.queryPinStatus=n,exports.btInfo=function(e){var t=e.buyNum,n=e.skuId,r=e.jdCategory,o=e.venderId,c=e.jdPrice,u=e.isXnzt,d=e.isZiying,s=e.isOverseaPurchase;return(0,a.commonFetch)({api:"btInfo",param:{num:t||1,skuid:n,cat:r.slice(0,3).join(","),ven:o,price:c,suit:u?"1":"0",jd:d?"1":"0",oversea:s>0?"1":"0"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.isNewUser=function(){return(0,a.commonFetch)({api:"isNewUser"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.samCardStatus=function(){return(0,a.commonFetch)({api:"samCardStatus"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.guessYouLike=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,a.commonFetch)({api:"guessYouLike",param:e},{reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return{code:e.success?0:1,message:e.error_msg}}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.pinYouLike=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.sku,n=e.recpos,r=void 0===n?"5711":n,o=e.count,c=e.c1,u=e.c2,d=e.c3;return(0,a.commonFetch)({api:"pinYouLike",param:{func:"pinlike",recpos:r,param:JSON.stringify({pagenum:1,count:o,sku:t,c1:c,c2:u,c3:d})}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.usedWareRecommend=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.source=e.source||"WQ",(0,a.commonFetch)({api:"usedWareRecommend",param:e}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.suitInfo=function(e){var t=e.skuId,n=e.jdCategory,r={channel:d.ENV.isWxEnv?4:d.ENV.isSqEnv?5:d.ENV.isMEnv?2:4,methods:"suitv2",sku:t,cat:(n||[]).slice(0,3).join(","),area:(0,m.getAddress)().areaId};return(0,a.commonFetch)({api:"suitInfo",param:r,encoding:"GBK"},{reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=0;return e&&e.suit&&200==e.suit.status&&e.suit.data||(t=1),{code:t,message:e.error_msg}}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.addressList=function(){return(0,a.commonFetch)({api:"addressList",isNeedLogin:!0,returnCode:"errCode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.wqToken=function(){var e=s.default.JD.cookie.get("wq_auth_token");{if(!e)return(0,a.commonFetch)({api:"wqToken",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{callback:"getWqAuthTokenCB",biz:"pingou_cps"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})});i.default.resolve(e)}},exports.detailImages=function(e){var t=e.skuId,n=e.descriptionId,r=e.isPlus;return(0,a.commonFetch)({api:"detailImages",param:{skuId:t,k:n,type:r?"plus":"normal"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.globalNotice=function(e){var t=e.jdCategory,n=void 0===t?[]:t,r=e.isOverseaPurchase;return(0,a.commonFetch)({api:"globalNotice",param:{callback:"globalBuyNoticeCB",platform:"3",category:n[0],type:r}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.specInfo=function(e){var t=e.skuId;return 2==e.type?(0,a.commonFetch)({api:"specInfo",param:{k1:t},encoding:"GBK"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})}):(0,a.commonFetch)({api:"specInfo",param:{k:"g"+t,u_source:d.ENV.isXcxEnv?"wxapp":"wxsqitemsou"},dataType:"html",encoding:"GBK"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.specification=function(e){return(0,a.commonFetch)({api:"specification",param:{skuid:e}}).then(function(e){var t=e.body;if(0==t.errcode){var n=t.data.propGroups,r=[];return(void 0===n?[]:n).map(function(e){e.atts&&e.atts.length&&(r=r.concat(e.atts))}),r}return[]},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.addCart=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.t=(new Date).getTime(),(0,a.commonFetch)({api:"addCart",returnCode:"errId",loginCode:"13",param:e}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.addCardList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,a.commonFetch)({api:"addCardList",noOtherParam:!0,isNeedLogin:!0,noToken:!0,param:e},{},!0).then(function(e){return e.body.success?i.default.resolve(!0):i.default.reject("添加失败，请稍后再试")},function(e){e.code;var t=e.msg;return i.default.reject(t)})},exports.checkChat=function(e){return(0,a.commonFetch)({api:"checkChat",param:{pid:e,callback:"checkChat"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.isErshouSku=function(e){return(0,a.commonFetch)({api:"isErshouSku",param:{skuIds:e}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.isNewSku=function(e){return(0,a.commonFetch)({api:"isNewSku",param:{usedSkuId:e}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.huanxinEnter=function(e){var t=e.skuId,n=e.isZiying,r=e.jdCategory,o=void 0===r?[]:r,c=e.areaIdArr,u=void 0===c?[]:c;return(0,a.commonFetch)({api:"huanxinEnter",param:{skuId:t,source:4,cid1:o[0],cid2:o[1],cid3:o[2],province:u[0]||"",city:u[1]||"",county:u[2]||"",commodityType:n?2:1}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getPpmsData=function(e){var t=/^(https*:){0,1}\/\/storage.360buyimg.com\/static-common\/xcx_ppms\/ppms.pagev(\d+)\.jsonp$/i,n=u.apiUrlMap[e]&&u.apiUrlMap[e].match(t)[2];return a.commonFetchPPMS.get(n).then(function(e){return i.default.resolve(e)})},exports.getVenderInfo=function(e){return(0,a.commonFetch)({api:"getVenderInfo",param:{venderIds:e,call:"getVenderInfo"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.shopCheckFav=function(e){return(0,a.commonFetch)({api:"shopCheckFav",param:{venderId:e,callback:"shopCheckFav"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.shopAddFav=function(e){return(0,a.commonFetch)({api:"shopAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,callback:"shopAddFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.shopDelFav=function(e){return(0,a.commonFetch)({api:"shopDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,callback:"shopDelFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getShopGiftList=function(e){return(0,a.commonFetch)({api:"getShopGiftList",param:{venderId:e,channel:6}}).then(function(e){var t=e.body;return t&&!t.errcode?t.shopgift||[]:[]},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getShopSignStatus=function(e){return(0,a.commonFetch)({api:"getShopSignStatus",param:{venderId:e,channel:2}}).then(function(e){var t=e.body;return t&&!t.errcode?{type:t.data&&t.data.type,code:t.data&&t.data.code}:{type:"",code:""}},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getShopActivityList=function(e){return(0,a.commonFetch)({api:"getShopActivityList",param:{venderId:e,callback:"getShopActivityList",t:(new Date).getTime()}}).then(function(e){var t=e.body;return!t||0==t.iRet&&1!=t.fan?(t.gift||[]).filter(function(e){return e.activeId&&e.giftId&&0==e.giftType&&0==e.giftLeftState&&1==e.state&&(e.dongCoupon&&e.dongCoupon.discount||e.jingBean&&e.jingBean.sendCount||e.jingCoupon&&e.jingCoupon.discount||e.point&&e.point.sendCount)}):[]},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.drawShopActivityGift=function(e,t,n){return(0,a.commonFetch)({api:"drawShopActivityGift",param:{venderId:e,activeId:t,giftId:n,t:(new Date).getTime(),callback:"drawShopActivityGift"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getAnswerList=function(e){return(0,a.commonFetch)({api:"getAnswerList",param:{productId:e,callback:"getAnswerList"}}).then(function(e){var t=e.body;if(0==t.resultCode){var n=t.result&&t.result.questionList||[];return n=n.slice(0,2),n=n.map(function(e){return p.only(e,"content answerCount")})}return[]},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.addedService=function(e){var t=e.skuId,n=e.jdCategory,r=void 0===n?[]:n,o=e.brandId,c=void 0===o?"":o,u=e.jdPrice,d=void 0===u?0:u;return(0,a.commonFetch)({api:"addedService",param:{skuid:t,cat:r.join(","),sence:23,brandid:c,price:d,area:(0,m.getAddress)().areaId,functionids:"8,12"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getNearLocShop=function(e,t,n){return(0,a.commonFetch)({api:"getNearLocShop",param:{shopgroupid:e,longitude:t,latitude:n}}).then(function(e){var t=e.body;if(0==t.errcode&&t.data&&t.data[0]){var n=t.data[0];return{locationid:n.addOneCode&&n.addSecCode?n.addOneCode+"-"+n.addSecCode+"-"+(n.addCode||0):"",id:n.storeId,name:n.storeName,addr:n.storeAddress,phone:n.phone}}return{}},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getShopAllAddr=function(e,t){return(0,a.commonFetch)({api:"getShopAllAddr",param:{venderid:e,shopgroupid:t,callback:"getShopAllAddr"}}).then(function(e){var t=e.body;if(0==t.errcode)return t.data},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getShopListById=function(e){var t=e.venderid,n=e.shopgroupid,r=e.page,o=e.addressid,c=e.level;return(0,a.commonFetch)({api:"getShopListById",param:{venderid:t,shopgroupid:n,page:r,pagesize:10,addressid:o,level:c,callback:"getShopListById"}}).then(function(e){var t=e.body;if(0==t.errcode)return t.data},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.changelnglat=function(e,t){return(0,a.commonFetch)({api:"changelnglat",param:{longitude:e,latitude:t,token:"PQ6X0/54/v4W8//Nil0NrWUDbzm01hPxSJz7aZIh57J/54Hl9VVQW7mwU2ty3Vm5"}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getPriceInfo=function(e,t){return h.changeData.grayList.indexOf("/ware/price/getPriceInfo")>-1?(0,a.commonFetch)({api:"ware_price_info",param:{skuIds:e,areaId:(0,m.getUserAddressID)(),storeId:t,channel:"5",pin:encodeURIComponent((0,m.gUserData)().pin)}}).then(function(e){var n=e.body;return"601"===n.code?{}:(n[0].storeid=t,n)},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})}):r(e,t)},exports.getShopRealPrice=r,exports.getCommentList=function(e,t,n,r,c){var u={version:"v2",sku:n,page:t+1,pagesize:10,sorttype:9==e?6:5,callback:"getCommentList"};return void 0!==e&&9!=e&&Object.assign(u,{score:e}),r&&Object.assign(u,{rid:r}),c&&Object.assign(u,{skucomment:1}),(0,a.commonFetch)({api:"getCommentList",param:u}).then(function(e){var t=e&&e.body||{};if("0"!==t.errcode)return console.log("commentCallback Error:"+t),i.default.reject({code:-1,msg:"评论拉取失败"});var n={};if((t=t.result||{}).productCommentSummary&&t.comments){n.productCommentSummary=t.productCommentSummary;for(var r=[],c=0,a=t.comments.length;c<a;++c){var u=t.comments[c];u.content=o(u.content),r.push(u)}return n.comments=r,t.hotCommentTagStatistics&&(n.hotCommentTagStatistics=t.hotCommentTagStatistics),n.maxPage=t.maxPage,n}console.log("commentCallback Error:"+t),i.default.reject({code:-1,msg:"评论拉取失败"})},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getFoldCommentList=function(e,t,n,r){var o={version:"v2",fold:1,sku:n,page:t+1,pagesize:10,score:e,callback:"getFoldCommentList"};return r&&Object.assign(o,{skucomment:1}),(0,a.commonFetch)({api:"getCommentList",param:o}).then(function(e){return e.body.result},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.pingouTuanStatus=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.t=Math.random();var t={api:"pingouTuanStatus",param:e,isNeedLogin:!0,returnCode:"iRet",loginCode:"2"};return b.systemInfo&&"qq"==b.systemInfo.AppPlatform&&(t.platform=11),(0,a.commonFetch)(t).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.jxLiveTuanStatus=function(e){var t=getCurrentPages()||[],n=((t[t.length-1]||{}).$query||{}).liveMSTuanId,r=void 0===n?"":n,o=(0,m.gUserData)()||{},c=o.wxAvatarUrl,u=o.avatarUrl,s=o.nickName,p=o.wxNickName,f={api:"jxLiveTuanStatus",param:{skuid:e,tuanid:r,headurl:c||u||"https://img12.360buyimg.com/img/s61x61_jfs/t1/102037/37/18162/13875/5e90412dEfdc5a301/95f4cea8639f36ab.png",nickname:p||s||"游客",platform:d.ENV.isPingouXcx?9:4,t:Math.random()},isNeedLogin:!0,returnCode:"ret",loginCode:1003};return b.systemInfo&&"qq"==b.systemInfo.AppPlatform&&(f.platform=11),(0,a.commonFetch)(f).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.itemIsReserved=function(e){var t={api:"itemIsReserved",param:{skuId:e,t:Math.random()},isNeedLogin:!0,returnCode:"retCode",loginCode:"13"};return(0,a.commonFetch)(t).then(function(e){var t=e.body,n=(void 0===t?{}:t).reData,r=void 0===n?[]:n;return!(!r[0]||!r[0].isyuyue)},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.commonRequest=function(e){var t=e.api,n=e.param;return(0,a.commonFetch)({api:t,param:n}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getLimitBuyInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.plusLimitBuy?new i.default(function(t,n){t(e.plusLimitBuy)}):(0,a.commonFetch)({api:"getLimitBuyInfo",param:{skuid:e.skuId||"",area:e.areaId||"",functionids:"10,11,13",cat:e.category||"",venderid:e.venderId||"",skuname:e.skuName||"",promoid:e.promoId||"",promotype:e.promoType||"",promoprice:e.promoPrice||"",callback:"getLimitBuyInfo"}}).then(function(e){var t=e.body||{},n=t.errcode,r=t.limitbuy||{},o=t.plus,c=t.yuyuedraw;return 0==n?(o&&(r.plusFlag=o),c&&(r.yuyuedraw=c),r):{}},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getRecommendDaojiaSku=function(e){var t=(0,m.getAddress)(),n=t.coordinate,r=t.areaId,o=n.split(","),c=r.split("_");if(o.length<2||!e)return i.default.reject();var u={longitude:o[0],latitude:o[1],upc:e};return c.length>=2&&(u.cityId=r),(0,a.commonFetch)({api:"getRecommendDaojiaSku",param:u}).then(function(e){var t=e.body;return 0==t.errcode?t.result||{}:{}},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getNewerTuanSwitch=function(){return(0,a.commonFetch)({api:"getNewerTuanSwitch"}).then(function(e){var t=e.body;return"1"==(t.data&&t.data[0]||{}).riskSwitch},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.addFamilyList=function(e){return(0,a.commonFetch)({api:"addFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.removeFamilyList=function(e){return(0,a.commonFetch)({api:"removeFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.obtainfterDiscountCoupons=c,exports.getCustomUrl=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return(0,a.commonFetch)({api:"getCustomUrl",param:{skuId:e,skuNum:t,client:2,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.valueAddedLocShops=function(e){return(0,a.commonFetch)({api:"valueAddedLocShops",param:{skuId:e}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.shopMemberCard=function(e){return(0,a.commonFetch)({api:"shopMemberCard",param:{brandId:e}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.getWantuanShareId=function(e,t){return(0,a.commonFetch)({api:"getWantuanShareId",isNeedLogin:!0,returnCode:"code",loginCode:"99",param:{skuId:e,activityId:t,biz:"item",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,n=e.msg;return i.default.reject({code:t,msg:n})})},exports.drawAfterDiscountCoupons=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments[1],n={success:!1,successList:[],failList:[]};return e.length?new i.default(function(r,o){c(e,t).then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.ret,c=t.coupon,a=void 0===c?[]:c,i=t.active,u=void 0===i?[]:i;n.success=0===o,a.forEach(function(t){var r=0===t.ret;e.forEach(function(e,o){e.key===t.couponkey&&n[r?"successList":"failList"].push({desc:e.desc,index:o})})}),u.forEach(function(t){var r=0===t.ret&&t.bingolevel>0;e.forEach(function(e,o){e.couponKey===t.couponkey&&n[r?"successList":"failList"].push({desc:e.desc,index:o})})}),r(n)}).catch(function(){r(n)})}):i.default.resolve(n)};var a=require("./fetch.js"),i=t(require("../../../../../libs/promise.min.js")),u=require("../../constants/api.js"),d=require("../util/util.js"),s=t(require("../../../../../common/wxcontext.js")),m=require("../../../../../common/userinfo_wqvue"),p=e(require("../../../../../common/utils.js")),f=t(require("../../constants/ump-config")),g=require("../../../../../common/request/request"),l=e(require("../../../../../common/login/loginv1")),h=require("../../../common/grayscale/data"),v=(require("../../../../../common/global_config.js"),require("../../../common/grayscale/interface-list.js")),y=require("../../../../../common/fe_report/usability.js"),b=getApp(),j=function(e){var t={source:d.ENV.isWxEnv?"2":"1",sceneid:e};return v.interfaceList&&v.interfaceList.includes("/pinbind/QueryPinStatus")&&(t.sourceChannel="detail"),(0,a.commonFetch)({api:"queryPinStatus",param:t}).then(function(e){var t=e.body;return(0,y.umpBiz)({bizid:"3001",operation:v.interfaceList&&v.interfaceList.includes("/pinbind/QueryPinStatus")?"23":"13",result:t&&t.errcode||-1,message:"二级页获取pin状态"}),0==t.errcode?t:13==t.errcode?l.doLogin().then(n).catch(function(){return null}):null},function(e){var t=e.code,n=e.msg;return function(){return(0,y.umpBiz)({bizid:"3001",operation:v.interfaceList&&v.interfaceList.includes("/pinbind/QueryPinStatus")?"23":"13",result:"1",message:"二级页获取pin状态"}),i.default.reject({code:t,msg:n})}})};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/js/model/baseModel.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/js/model/fetch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){var t=e.api,n=e.apiUrl,r=e.param,o=e.otherOpt,a=void 0===o?{}:o,u=e.encoding,p=e.dataType,d=e.expire,l=e.noToken,m=e.noOtherParam,h=e.cacheKey,f=n||i.apiUrlMap[t];m||c.ENV.isMEnv&&(r.sceneval="2");var g="";c.ENV.isXcxEnv||(g=r.callback?r.callback:r.call?r.call:t+"CB",delete r.callback);var v={url:f,data:r,dataType:p||(c.ENV.isXcxEnv?"":"jsonp"),jsonpCallback:g,expire:d,cacheKey:h,noToken:l};return u&&(v.encoding=u),s.default[t]&&(v.ump={bizId:s.default.BIZ_ID_WQVUE,opId:s.default[t]}),v.ump&&a&&a.reportHook&&(v.ump.reportHook=a.reportHook),v}function n(e,i,c){var s=e.api,u=e.apiUrl,d=e.param,l=void 0===d?{}:d,m=e.dataType,h=e.encoding,f=e.isNeedLogin,g=void 0!==f&&f,v=e.dontLoginBefore,P=void 0!==v&&v,y=e.loginFailContinue,O=void 0!==y&&y,b=e.returnCode,x=void 0===b?"errCode":b,k=e.loginCode,q=void 0===k?"13":k,T=e.expire,E=void 0!==T&&T,L=e.noToken,M=void 0!==L&&L,N=e.noOtherParam,j=void 0!==N&&N,D=e.cacheExcludeParamKeys,_=void 0===D?[]:D,C=e.cacheKey,I=g&&!P?o.getLoginPromise():a.default.resolve({}),K=t({api:s,apiUrl:u,param:l,otherOpt:i,encoding:h,dataType:m,expire:E,noToken:M,noOtherParam:j,cacheKey:C}),U=JSON.stringify(K);if(_.length>0){var S=Object.assign({},l);_.forEach(function(e){delete S[e]}),U=JSON.stringify(t({api:s,apiUrl:u,param:S,otherOpt:i,encoding:h,dataType:m,expire:E,noToken:M,noOtherParam:j,cacheKey:C}))}return p[U]=I.then(function(e){return r.request.get(K).then(function(e){var t=e.body,r={body:t,header:e.header};return g&&t[x]==q?O?o.doLogin().then(function(){return n({api:s,param:l,isNeedLogin:!1},i,!0)}).catch(function(){return n({api:s,param:l,isNeedLogin:!1},i,!0)}):o.doLogin().then(function(){return n({api:s,param:l,isNeedLogin:!1},i,!0)}):r})}).catch(function(e){var t=e.code,n=e.message;return console.log(s+"接口获取失败，code:"+t+"，msg:"+n),a.default.reject({code:t,msg:n})}),p[U]}Object.defineProperty(exports,"__esModule",{value:!0}),exports.commonFetchPPMS=void 0,exports.commonFetch=n,exports.clearRequestList=function(){p={},d.clearPpmsData()};var r=require("./request"),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../../../../common/login/loginv1")),i=require("../../constants/api"),a=e(require("../../../../../libs/promise.min")),c=require("../util/util"),s=e(require("../../constants/ump-config")),u=require("../../../../../common/biz.js"),p={},d=exports.commonFetchPPMS={delay:300,ids:[],ppmsPromise:null,ppmsData:{},clearId:function(){this.ids=[]},clearPpmsData:function(){this.idppmsData={}},get:function(e){return this.ppmsData[e]?a.default.resolve(this.ppmsData[e]):(!this.ids.includes(e)&&this.ids.push(e),this.request().then(function(t){return t&&t[e]||[]}))},request:function(){var e=this;return this.ppmsPromise||(this.ppmsPromise=new a.default(function(t,n){setTimeout(function(){(0,u.getMultiPPMS)(e.ids).then(function(n){return Object.assign(e.ppmsData,n),t(n)}).catch(function(){return t({})}),e.ppmsPromise=null,e.clearId()},e.delay)})),this.ppmsPromise}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/js/model/fetch.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/js/model/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],o=e.url,r=/https:\/\/?([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6}/,p=i.changeData.grayList,f=o.replace(r,"");if(!(p.indexOf(f)>-1||d.interfaceList.indexOf(f)>-1))return(0,a.request)(e,t);if(s.FUCTIONID_MAP[f]){var m=s.baseApi+f,y={platform:2,source:"wxaitem",uuid:(0,u.checkVisitKey)()};if("/commodity/comment/getcommentlist"!==f)for(var g in e.data){var I=e.data;switch(g){case"sku":y.skuId=I[g];break;case"areaid":y.locationId=I[g];break;case"skutype":y.skuType=I[g];break;case"ispinggou":y.isPg=I[g];break;case"device_type":y.deviceType=I[g];break;case"client":y.clientType=I[g];break;default:y[g]=I[g]}}else for(var v in e.data){var P=e.data;y[v]=P[v]}var O={url:m,data:{appid:"wx_mp_item_second",loginType:11,uuid:(0,u.checkVisitKey)(),loginWQBiz:"golden-trade",client:wx.getSystemInfoSync().platform,clientVersion:wx.getSystemInfoSync().version,xAPIScval2:getApp().appType||(0,l.getChannel)()||"wx"},channel:"http-direct"};-1!==s.ANTI_SPIDER.indexOf(s.FUCTIONID_MAP[f].functionId)&&(y.clientPageId="W_jdgwxcx_productdetail"),-1!==s.RISK_FINGER.indexOf(s.FUCTIONID_MAP[f].functionId)&&(O.eidReport=!0),s.PSIGN_APPID[s.FUCTIONID_MAP[f].functionId]&&(O.color=!0,O.verifyCode=s.PSIGN_APPID[s.FUCTIONID_MAP[f].functionId],O.data.appid="wx_item_new"),"string"==typeof s.FUCTIONID_MAP[f]?(O.data.functionId=s.FUCTIONID_MAP[f],O.data.body=JSON.stringify(y)):(O.data.functionId=s.FUCTIONID_MAP[f].functionId,O.data.body=JSON.stringify(n({},y,{templateId:s.FUCTIONID_MAP[f].templateId})));for(var b in e)"url"!==b&&"data"!==b&&"channel"!==b&&(O[b]=e[b]);return console.log("请求灰度接口:",m),new Promise(function(o,r){return(0,a.request)(O,t).then(function(r){"19"===r.header["x-api-wl-message"]||"19"===r.header["X-API-WL-Message"]?c.login.getLoginPromise(c.LOGIN_OPTIONS).then(function(e){o((0,a.request)(O,t))}).catch(function(e){console.log("登录态失效,重试失败"),o(r)}):"/commodity/comment/getcommentlist"===f&&r.body&&"11016"===r.body.errcode?o((0,a.request)(e,t)):"/itemv3/wxadraw"===f?(r.body.domain.data.gray=!0,o(r)):o(r)}).catch(function(r){switch(console.log("gray error:",r),f){case"/ware/notify/getUserUsualAddress":e.url="https://wq.jd.com/commodity/notify/GetReceiverInfo";break;case"/ware/event/FavCommAdd":e.url="https://wq.jd.com/fav/comm/FavCommAdd";break;case"/ware/notify/isSupportOrder":e.url="https://wq.jd.com/commodity/notify/IsSupportOrder"}o((0,a.request)(e,t))})})}if(s.ROUTER_MAP[f]){var h=s.ROUTER_MAP[f],x=n({},e);return x.url=h,x.channel="http-direct",new Promise(function(o,r){return(0,a.request)(x,t).then(function(e){return o(e)}).catch(function(r){return o((0,a.request)(e,t))})})}console.log(f,"不存在灰度接口，请检查ducc配置")}function t(e,t,o){"function"==typeof t&&(o=t);var n={};return"object"===(void 0===t?"undefined":r(t))?Object.assign(n,{data:t},{url:e}):"string"==typeof e?Object.assign(n,{url:e}):Object.assign(n,e),{options:n,cb:o}}function o(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"GET";return function(r,n,a){var i=t(r,n,a),c=i.options,s=i.cb;return c.method=o,e(c,s)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.del=exports.put=exports.post=exports.get=exports.request=void 0;var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(e[r]=o[r])}return e},a=require("../../../../../common/request/request"),i=require("../../../common/grayscale/data"),c=require("../../../common/grayscale/index"),s=require("../../../common/grayscale/const"),u=require("../../../../../common/visitkey"),d=require("../../../common/grayscale/interface-list"),l=require("../../../common/js/util/getChannel");e.get=o("GET"),e.post=o("POST"),e.put=o("PUT"),e.del=o("DELETE"),exports.request=e;exports.get=o("GET"),exports.post=o("POST"),exports.put=o("PUT"),exports.del=o("DELETE");
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/js/model/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/itemBase/js/util/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t){for(var r=0,o=t-(e+"").length;r<o;r++)e="0"+e;return e+""}function r(e,t,r,n){var i=arguments.length>4&&void 0!==arguments[4]&&arguments[4],a=n||"navigateTo",c=void 0;t.xcx||t.h5?c=t:((c={}).xcx=t,c.h5=t);var d=null;if(s.isXcxEnv&&"h5"!=r&&c.xcx){if((d=c.xcx).cb&&d.cb(),d.params&&d.params.ptag&&(u.reportClick(d.params.ptag,d.params.ptagExtra||{}),delete d.params.ptag),d.url&&d.url.indexOf("pages/pay/index/index")>-1){d.params||(d.params={}),d.params.sourcefrom="detail";var l=getCurrentPages(),p=l[l.length-1];p&&p.favorablerate>0&&(d.params.favorablerate=p.favorablerate)}e.$goto(d.url,d.params,{method:a,skipSwitchUrl:i})}else if(c.h5){var f=c.h5,m=f.params,g=f.url;if(m){var v=o(m,!0);v&&(g=g.indexOf("?")>-1?g+"&"+v:g+"?"+v)}var h=function(){"navigateTo"==a?location.href=g:location.replace(g)};f.cb&&f.cb(),m&&m.ptag?(u.reportClick(m.ptag,m.ptagExtra||{}),setTimeout(function(){h()},300)):h()}}function o(e,t){var r=[];for(var o in e)void 0!==e[o]&&(t&&"ptag"==o.toLocaleLowerCase||("string"==typeof e[o]&&(e[o]=e[o].replace(/%/g,"%25"),e[o]=e[o].replace(/&/g,"%26"),e[o]=e[o].replace(/\?/g,"%3F"),e[o]=e[o].replace(/=/g,"%3D")),r.push(o+"="+e[o])));return r.join("&")}function n(e,t){var r="";try{r=(t||"").replace(/{#(\w+)#}/g,function(t,r){return 0===e[r]?"0":e[r]||""})}catch(e){console.warn("jsonToTpl fail"+t)}return r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.onceObserveIn=exports.onceObserveOut=exports.deepExtend=exports.ENV=exports.reporter=void 0;var i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.throttle=function(e,t,r){var o=void 0,n=void 0;return function(){var i=this,a=arguments,c=+new Date;if(o&&c<o+t){if(!r)return;clearTimeout(n),n=setTimeout(function(){o=c,e.apply(i,a)},t)}else o=c,e.apply(i,a)}},exports.formatPrice=function(e){return(e/100||0).toFixed(2)+""},exports.addZero=t,exports.formatTime=function(e,r){var o=["日","一","二","三","四","五","六"];return r.replace(/yyyy|YYYY/,e.getFullYear()).replace(/yy|YY/,t(e.getFullYear()%100,2)).replace(/mm|MM/,t(e.getMonth()+1,2)).replace(/m|M/g,e.getMonth()+1).replace(/dd|DD/,t(e.getDate(),2)).replace(/d|D/g,e.getDate()).replace(/hh|HH/,t(e.getHours(),2)).replace(/h|H/g,e.getHours()).replace(/ii|II/,t(e.getMinutes(),2)).replace(/i|I/g,e.getMinutes()).replace(/ss|SS/,t(e.getSeconds(),2)).replace(/s|S/g,e.getSeconds()).replace(/w/g,e.getDay()).replace(/W/g,o[e.getDay()])},exports.gotoUrl=r,exports.parsePath=function(e){if(!l.test(e)){var t=e.split(".");return function(e){for(var r=0;r<t.length;r++){if(!e)return;e=e[t[r]]}return e}}},exports.getAddrInfo=function(){var e="";if(s.isXcxEnv)try{var t=a.default.getStorageSync("cookies");t&&(e=t._data&&t._data.wq_addr&&t._data.wq_addr.value||"")}catch(e){console.log(e)}else e=a.default.JD.cookie&&"function"==typeof a.default.JD.cookie.get&&a.default.JD.cookie.get("wq_addr")||"";return e},exports.goBack=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.delta,o=void 0===t?1:t,n=e.instance;(getCurrentPages()||[]).length>1?a.default.navigateBack({delta:o}):n&&r(n,{xcx:{url:s.isPingouXcx?"/pages/pingou/index/index":"/pages/index/index"}})},exports.getScrollTop=function(){if(s.isXcxEnv){var e=a.default.createSelectorQuery();return new d.default(function(t,r){e.selectViewport().scrollOffset(function(e){e?t(e.scrollTop):r()}).exec()})}var t=0,r=0,o=0;return document&&document.body&&(t=document.body.scrollTop||0),document&&document.documentElement&&(r=document.documentElement.scrollTop||0),o=t>r?t:r,d.default.resolve(o)},exports.getClientInfo=function(){var e={windowWidth:arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,windowHeight:arguments.length>1&&void 0!==arguments[1]?arguments[1]:0};if(s.isXcxEnv){if("function"==typeof getApp){var t=getApp().systemInfo||e;e.windowWidth=t.windowWidth,e.windowHeight=t.windowHeight}}else"object"==("undefined"==typeof window?"undefined":i(window))&&(e.windowWidth=window.innerWidth||document.documentElement&&document.documentElement.clientWidth||document.body&&document.body.clientWidth,e.windowHeight=window.innerHeight||document.documentElement&&document.documentElement.clientHeight||document.body&&document.body.clientHeight);return e},exports.querystring=o,exports.formatAdText=function(e,t){if(!e)return[];var r=/<a(?:[\s]+|[\s]+[^<>]+[\s]+)href=["'\\]*([^<>"'\\]*)["'\\]*[^<>]*>([\d\D]*)<\/\s?a>/g,o=e.match(r),n=[],i=[],a=[];o&&o.length?(o.forEach(function(t){var r=e.indexOf(t),o=r+t.length;n.push(r,o)}),n.push(e.length),n.reduce(function(t,r,o,n){return i.push(e.slice(t,r)),r},0),a=i.map(function(e){var o=r.exec(e);if(o){var n=t(o[1]),i=o[1]&&o[1].trim();return n&&"Jshop"===n.type&&(i=i.indexOf("?")>-1?i+"&wxAppName=jd":i+"?wxAppName=jd"),n?{txt:o[2],url:i,type:n.type,id:n.id}:{}}return{txt:e}})):a=[{txt:e}];var c="";return a.forEach(function(e){e.url&&(c={txt:"查看>",url:e.url,type:e.type,id:e.id,adType:"entry"})}),c&&a.push(c),a},exports.checkURL=function(e){var t=[{regs:[/item\.jd\.com\/(\d+)\.html/,/item\.jd\.hk\/(\d+)\.html/,/item\.yiyaojd\.com\/(\d+)\.html/],type:"item"},{regs:[/m\.jd\.com\/product\/(\d+)\.html/,/m\.jd\.com\/ware\/view\.action\?\S*?wareId=(\d+)/,/item\.m\.jd\.com\/product\/(\d+)\.html/,/item\.m\.jd\.com\/ware\/view\.action\?\S*?wareId=(\d+)/,/m\.yiyaojd\.com\/ware\/view\.action\?\S*?wareId=(\d+)/,/m\.yiyaojd\.com\/product\/(\d+)/,/mitem\.jd\.hk\/product\/(\d+)\.html/,/mitem\.jd\.hk\/ware\/view\.action\?\S*?wareId=(\d+)/],type:"item"},{regs:[/wqitem\.jd\.com\/item\/view\?\S*?sku=(\d+)/,/wqitem\.jd\.hk\/item\/view\?\S*?sku=(\d+)/,/wq\.jd\.com\/item\/view\?\S*?sku=(\d+)/,/wqitem\.jd\.com\/item\/view\?\S*?sku=(\d+)/,/wqmitem\.jd\.com\/item\/view\?\S*?sku=(\d+)/],type:"item"}];return t.push({regs:[/wq\.jd\.com\/mshop\/gethomepage\?\S*?venderId=(\d+)/,/wqshop\.jd\.com\/mshop\/gethomepage\?\S*?venderId=(\d+)/,/shop\.m\.jd\.com\/mshop\/gethomepage\?\S*?venderId=(\d+)/],type:"shop"}),function(e){var r=!0,o=!1,n=void 0;try{for(var i,a=t[Symbol.iterator]();!(r=(i=a.next()).done);r=!0){var c=i.value,d=!0,u=!1,s=void 0;try{for(var l,p=c.regs[Symbol.iterator]();!(d=(l=p.next()).done);d=!0){var f=l.value.exec(e);if(f)return{type:c.type,id:f[1]}}}catch(e){u=!0,s=e}finally{try{!d&&p.return&&p.return()}finally{if(u)throw s}}}}catch(e){o=!0,n=e}finally{try{!r&&a.return&&a.return()}finally{if(o)throw n}}return!1}},exports.formatTimeSimple=function(e){var t=function(e){return(e<10?"0":"")+e};return{year:e.getFullYear(),month:t(e.getMonth()+1),day:t(e.getDate()),hour:t(e.getHours()),min:t(e.getMinutes()),sec:t(e.getSeconds())}},exports.getTimeDetail=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(e<=0)return{days:"00",hours:"00",minutes:"00",seconds:"00",hundredMilliseconds:"0"};var r=t?1e3:1,o=Math.floor(e/(86400*r)),n=e-3600*o*24*r,i=("0"+Math.floor(n/(3600*r))).slice(-2),a=n-3600*i*r,c=("0"+Math.floor(a/(60*r))).slice(-2),d=a-60*c*r,u=("0"+Math.floor(d/r)).slice(-2),s=d-u*r;return{days:o,hours:i,minutes:c,seconds:u,hundredMilliseconds:("0"+Math.floor(s/100)).slice(-1)}},exports.str2json=function(e){if(!e)return!1;try{return JSON.parse(e.replace("\t",""))}catch(e){return!1}},exports.jsonToTpl=n,exports.jsonToTplArr=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=[];try{var o=/{#(\w+)#}/g;r=t.split(/({#\w+#})/).filter(function(e){return e}).map(function(t){if(t){var r=0,i=t;return o.test(t)&&(r=1,i=n(e,t)),{type:r,text:i}}})}catch(e){console.warn("jsonToTpl fail"+t)}return r},exports.getSpecifySku=function(e,t){var r=[],o=t;if(o)for(var n=0;n<o.length;n++){var i=!1;for(var a in e)e[a]&&o[n][a]!=e[a]&&(i=!0);i||r.push(o[n].skuId)}return r},exports.getGray=function(e){e=e||0;var t=a.default.JD.cookie.get("visitkey")||"0",r=a.default.JD.cookie.get("wq_uin"),o=a.default.JD.cookie.get("pin");return r&&~" 455641804 3930618783 4702487425 4068428191 5881223 707062524 3978935903 4702487425 3934950771 4612271440 4154686945 3982814220 3932689101 707062524 4783700082 19511709003 ".indexOf(" "+r+" ")||o&&~" jd_7610f0c9b24fe 13760273856_p 好吃的muffin a2193705 叶果萍 domonmy2002 nathenever 克什米尔inn ethanpi wdNebtbibiNQNwj honghui2724 7548408-86490653 limeivivian herizonyan s1845754433990530 jd_45bafb42d1d58 598941952 349991516_m 63670516-41431690 citrixcai wy112358132134 189656068-571334 532964875 jd_7b8f8fe3cc2de 18612451819_p jabeye003 我是茄子哟哟 jd_667838c9fb99c ".indexOf(" "+o+" ")||parseInt(t.substr(-2),10)<e},exports.IsNum=function(e){if(null!=e){var t=/\d*/i;return e.match(t)==e}return!1},exports.htmlDecodeByRegExp=function(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩")},exports.delHtmlTag=function(e){return"string"==typeof e?e.replace(/<[^>]+>/g," "):""},exports.validImgUrl=function(e){var t=/^(http:|https:)?\/\//i;return e&&t.test(e)?e:""},exports.fixProtocol=function(e){return e&&(e=e.replace(/^(http:\/\/|\/\/)/,"https://")),e},exports.parseTime=function(e){return e?+new Date(e.replace(/-/g,"/"))/1e3:""},exports.createURL=function(e,t){var r=[];for(var o in t)r.push(o+"="+encodeURIComponent(t[o]));return e+(e.indexOf("?")>-1?"&":"?")+r.join("&")},exports.colorToRgba=function(e,t){(t=Number.parseFloat(t))>1&&(t/=100);var r=/^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/,o=(e=e||"").toLowerCase();if(o&&r.test(o)){if(4===o.length){for(var n="#",i=1;i<4;i+=1)n+=o.slice(i,i+1).concat(o.slice(i,i+1));o=n}for(var a=[],c=1;c<7;c+=2)a.push(Math.floor(parseInt("0x"+o.slice(c,c+2))));return a.push(t),"RGB("+a.join(",")+")"}return o};var a=e(require("../../../../../common/wxcontext")),c=e(require("../../../../../api/Ptag/report_manager_wqvue")),d=e(require("../../../../../libs/promise.min.js")),u=exports.reporter={pvExtraData:{sku_id:"",item_type:""},extraData:{sku_id:"",item_type:""},setPvExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.pvExtraData,e)},setExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.extraData,e)},reportDetailPV:function(e,t,r,o,n){var i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{};try{i=Object.assign({},this.pvExtraData,this.extraData,i),c.default.addDetailPagePv(e,t,r,o,n,i)}catch(e){console.error("PV上报报错了~~"+e)}},reportExposure:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};try{t=Object.assign({},this.extraData,t),c.default.addPtagExposure(e,t)}catch(e){console.error("曝光上报报错了~~"+e)}},reportClick:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};try{t=Object.assign({},this.extraData,t),c.default.addPtag(e,t)}catch(e){console.error("点击上报报错了~~"+e)}}},s=exports.ENV={isWxEnv:"weixin"==a.default.JD.device.scene,isSqEnv:"qq"==a.default.JD.device.scene,isMEnv:"object"==("undefined"==typeof location?"undefined":i(location))&&(/(^|[&|?])sceneval=2([&|#]|$)/.test(location.search)||"home.m.jd.com"==document.domain),isXcxEnv:a.default.isXCX,isPingouXcx:"2"==a.default.JD.cookie.get("wxapp_type"),isSpecialXcxEnv:"object"==("undefined"==typeof window?"undefined":i(window))&&window.location&&-1!=a.default.JD.url.getUrlParam("sourceEnd").indexOf("wxapp_"),platform:a.default.isXCX?"function"!=typeof getApp||"android"!==getApp().systemInfo.platform&&!/android/gi.test(getApp().systemInfo.system)?"ios":"android":/android/gi.test(navigator.userAgent)?"android":"ios"},l=/[^\w.$]/,p=(exports.deepExtend=function e(t){var r=void 0;if(null==t||"object"!=(void 0===t?"undefined":i(t)))return t;if(t instanceof Date)return(r=new Date).setTime(t.getTime()),r;if(t instanceof Array){r=[];for(var o=0,n=t.length;o<n;o++)r[o]=e(t[o]);return r}if(t instanceof Object){r={};for(var a in t)t.hasOwnProperty(a)&&(r[a]=e(t[a]));return r}console.warn("Unable to copy obj! Its type isn't supported.")},function(e,t){var r=(arguments.length>2&&void 0!==arguments[2]?arguments[2]:{}).viewportObj,o=void 0===r?{}:r,n=arguments[3],i=void 0,a=function(){},c=function(e){"function"==typeof n&&n(e)};i=e.createIntersectionObserver(),a=function(){i&&("function"==typeof i.disconnect&&i.disconnect(),i=null)};try{i.relativeToViewport(o).observe(t,c)}catch(e){c()}return{disconnect:a}});exports.onceObserveOut=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=arguments[3],n=p(e,t,r,function(e){0===e.intersectionRatio&&("function"==typeof o&&o(),n.disconnect())})},exports.onceObserveIn=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=arguments[3],n=p(e,t,r,function(e){e.intersectionRatio>0&&("function"==typeof o&&o(),n.disconnect())})};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/itemBase/js/util/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/components/giftPool/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("./store"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../../common/wxcontext.js")),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}(require("../../../../../common/toast/toast.js")),s={props:{goods:Object,flag:Boolean,poolList:Array,pageKey:String},store:t.storeFn,watch:{},methods:{onTapItem:function(t){var e=t.currentTarget.dataset,o=e.poolIdx,s=e.index,i=JSON.parse(JSON.stringify(this.poolList));if(this.flag){i[o].list[s].selected=!i[o].list[s].selected;var n=this.calcNum(i);if(!n&&0!==n)return;this.setData({chosenNum:n,poolList:i})}else i[o].list.forEach(function(t){t.selected=!1}),i[o].selectedIndex=s,i[o].list[s].selected=!0,this.setData({poolList:i})},onConfirm:function(t){if(this.flag){var s=this.calcNum(this.poolList);if(!s)return;if(s<this.goods.num)return void o.show({icon:"none",content:"搭配赠品需选择 "+this.goods.num+" 件",page:this})}e.default.JD.events.trigger("skuLayer.giftPool.update."+this.pageKey,this.poolList);var i=setTimeout(function(){clearTimeout(i),wx.navigateBack()},50)},minusGoodsNum:function(t){var e=t.currentTarget.dataset,o=e.poolIdx,s=e.index,i=JSON.parse(JSON.stringify(this.poolList)),n=i[o].list[s].num;if(1!=n){i[o].list[s].num=n-1;var r=this.calcNum(i);r&&this.setData({poolList:i,chosenNum:r})}},plusGoodsNum:function(t){var e=t.currentTarget.dataset,o=e.poolIdx,s=e.index,i=JSON.parse(JSON.stringify(this.poolList)),n=i[o].list[s].num;i[o].list[s].num=n+1;var r=this.calcNum(i);r&&this.setData({poolList:i,chosenNum:r})},calcNum:function(t){var e=t[0].list.filter(function(t){return t.selected}),s=e&&e.length&&e.reduce(function(t,e){return t+e.num},0)||0;if(s<=this.goods.num)return s;o.show({icon:"none",content:"最多选择 "+this.goods.num+" 件",page:this})}}};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/components/giftPool/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/components/giftPool/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){return{state:{chosenNum:0},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/components/giftPool/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/components/noticeForm/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return o.changeData.grayList.indexOf(e)>-1}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getReceiverInfo=function(o){return t.getLoginPromise().then(function(){var t="",a="arrive"==o?"/commodity/notify/GetReceiverInfo":"/ware/notify/getUserUsualAddress";return t="/commodity/notify/GetReceiverInfo"==a?n.receiverInfo:e(a)?i.receiverInfo:n.receiverInfo,(0,r.request)({url:t,data:{callback:"notifyCB",r:Math.random()}})}).then(function(e){var r=e.body;return 0===r.errcode&&r.result&&r.result.length>0?(r.result.forEach(function(e){e.adid=e.id,e.addrfull=e.address}),r.result):[]}).catch(function(){return[]})};var r=require("../../../itemBase/js/model/request"),t=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../../../common/login/login")),o=require("../../../common/grayscale/data"),n={receiverInfo:"https://wq.jd.com/commodity/notify/GetReceiverInfo"},i={receiverInfo:"https://beta-api.m.jd.com/ware/notify/getUserUsualAddress"};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/components/noticeForm/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/components/suit/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}function e(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}Object.defineProperty(exports,"__esModule",{value:!0});var a=require("./store"),r=require("../../../itemBase/js/handler/action"),i=require("../../../itemBase/js/util/util"),s=t(require("../../../itemBase/constants/ptag-constants")),n=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../../common/wxcontext")),o=t(require("../../../../../common/toast/toast")),u={props:{packList:Array,entries:Array},store:a.storeFn,watch:{entries:function(t){t&&t[0]&&t[0].reid&&this.setData(e({},"unfold."+t[0].reid,!0))}},methods:{toggle:function(t){var a=t.currentTarget.dataset.reid;this.setData(e({},"unfold."+a,!this.data.unfold[a]))},gotToBuy:function(t){var e={commlist:[t.currentTarget.dataset.cartid,"",1,"",4,0,0].join(",")};(0,i.gotoUrl)(this,{url:"/pages/pay/index/index",params:e})},addToCart:function(t){var e=this,a=t.currentTarget.dataset.cartid;(0,r.addCart)({skuid:a,isRelated:!0}).then(function(t){e.addToCartHandler(null,t)}).catch(function(t){e.addToCartHandler(t)}),i.reporter.reportClick(s.VIEW_SUIT_ADD_TO_CART)},addToCartHandler:function(t,e){return t?o.show({page:this,content:"string"==typeof t?t:t.message}):(n.default.JD.events.trigger("cartrefresh"),o.show({page:this,icon:"success",content:"加入购物车成功"}))},showSkuPanel:function(t){var e=t.currentTarget.dataset,a=e.sku,r=e.pidx,i=e.idx,s=this.entries[r],n={pIndex:r,iIndex:i,packList:this.packList,suit:s};this.skuPanelData.sku=a,this.skuPanelData.suitPackData=n,this.showSkuLayerFlag=!0},closeSkuLayer:function(){this.showSkuLayerFlag=!1},handleSkuChange:function(t){var e=this.entries,a=t.detail,r=a.info,i=a.num,s=a.suitPackData,n=s.pIndex,o=s.iIndex,u=s.suit,c=u.price,d=u.mprice,l=u.dis,h=r.sku,f=r.choose,p=r.cover,m=r.skuName;e[n].cartid=e[n].cartid.split("_"),e[n].cartid[+o+1]=h,e[n].cartid=e[n].cartid.join("_"),e[n].item[o].sku=h,e[n].item[o].name=m,e[n].item[o].choose=f,e[n].item[o].num=i,e[n].item[o].img=p,e[n].price=c,e[n].mprice=d,e[n].dis=l,this.setData({entries:e}),this.skuPanelData.sku=h,this.skuPanelData.suitPackData=s,this.showSkuLayerFlag=!1}}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/components/suit/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/components/suit/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){return{state:{unfold:{},soldOut:{},skuPanelData:{sku:"",price:"",cover:"",suitPackData:{}},showSkuLayerFlag:!1},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/components/suit/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/arriveNotice/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PTAG={CLICK_BTN_NOTICEME:"7418.26.4",CLICK_DIALOG_BTN_SET_NOTICE:"7418.26.6",CLICK_DIALOG_SET_NOTICE_AGAIN:"7418.26.11",CLICK_WXAUTH_ALLOW:"7418.26.25",CLICK_WXAUTH_CANCEL:"7418.26.26",EXPOSURE_PAGE:"7418.26.3",EXPOSURE_DIALOG_SET_NOTICE:"7418.26.5",EXPOSURE_TOAST_SET_NOTICE_FAIL:"7418.26.7",EXPOSURE_TOAST_SET_NOTICE_SUCCESS:"7418.26.8",EXPOSURE_DIALOG_SET_NOTICE_FAIL:"7418.26.9",EXPOSURE_DIALOG_LOW_VERSION:"7418.26.12",EXPOSURE_DIALOG_GUIDE_SET:"7418.26.24"};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/arriveNotice/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/arriveNotice/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(){var e=i.getCookie("wq_addr"),t=e?e.split("|"):[];return[t[0]||"0",t[1]||"19_1607_3155_0",t[2]||"广东_深圳市_南山区_",t[3]||""]}function r(e){var o={addr:t()[1].replace(/_/g,"-"),sku:e,r:Math.random()};return c.getLoginPromise().then(function(){return(0,u.request)({url:s.subscribe,data:o})}).then(function(t){var o=t.body;return"13"==o.errcode?c.doLogin().then(function(){return r(e)}):0==o.errcode&&o.result?1==o.result.resultCode&&o.result.templateId?o.result.templateId:Promise.reject(o.result.resultCode):Promise.reject(null)})}function o(e){var r=t()[1],n=Object.assign({},e,{addr:r,r:Math.random()});return c.getLoginPromise().then(function(){return(0,u.request)({url:s.autoBuy,data:n})}).then(function(t){var r=t.body;return"13"==r.errcode?c.doLogin().then(function(){return o(e)}):0==r.errcode&&r.result?1==r.result.resultCode&&r.result.templateId?r.result.templateId:Promise.reject(r.result.resultCode):Promise.reject(null)})}function n(e){return u.request.get({url:s.supportAutoBuy,data:{callback:"supportAutoBuyCB",sku:e}}).then(function(t){var r=t.body,o=void 0===r?{}:r;return 0===o.errcode&&1===o.result||13===o.errcode&&c.doLogin().then(function(){return n(e)})}).catch(function(e){return!1})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.subscribeItem=r,exports.subscribeAutoBuy=o,exports.getReceiverInfo=function(){return c.getLoginPromise().then(function(){return(0,u.request)({url:s.receiverInfo,data:{callback:"notifyCB",r:Math.random()}})}).then(function(e){var t=e.body;return 0===t.errcode&&t.result&&t.result.length>0?(t.result.forEach(function(e){e.adid=e.id,e.addrfull=e.address}),t.result):[]}).catch(function(){return[]})},exports.getPPMS=function(e,t){var r=t?"pgxcx":"xcx",o=2==e?"newpg":1==e?"oldpg":"normal";return u.request.get({url:s.ppms}).then(function(e){var t=e.body,n=void 0===t?{}:t,u=!1;return(n&&n.data||[]).forEach(function(e){var t=e.channel&&e.channel.split(";")||[],n=e.itemType&&e.itemType.split(";")||[];t.includes(r)&&n.includes(o)&&"arrivalNoticeOrder"==e.key&&(u=!0)}),u}).catch(function(e){return!1})},exports.supportAutoBuy=n;var u=require("../../../itemBase/js/model/request"),c=e(require("../../../../../common/login/login")),i=e(require("../../../../../common/cookie-v2/cookie")),s={receiverInfo:"https://wq.jd.com/commodity/notify/GetReceiverInfo",subscribe:"https://wq.jd.com/commodity/notify/SubscribeStock",autoBuy:"https://wq.jd.com/commodity/notify/StockOrder",ppms:"https://storage.360buyimg.com/static-common/xcx_ppms/item_v2/ppms.pagev36958.json",supportAutoBuy:"https://wq.jd.com/commodity/notify/IsSupportOrder"};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/arriveNotice/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/chooseShop/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}function t(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function a(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,a){function s(r,i){try{var o=t[r](i),d=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(d).then(function(e){s("next",e)},function(e){s("throw",e)});e(d)}return s("next")})}}Object.defineProperty(exports,"__esModule",{value:!0});var s=require("./store.js"),r=require("../../../itemBase/js/model/baseModel.js"),i=e(require("../../../../../common/userinfo_wqvue")),o=e(require("../../../../../common/toast/toast.js")),d=e(require("../../../../../common/fe_helper.js")),n=e(require("../../../../../common/localStorage")),c=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext.js")),h=e(require("../../../itemBase/js/util/util.js")),u=require("../../../common/grayscale/index"),l=require("../../../common/grayscale/data"),p=require("../../../common/js/util/runtime"),f={addressId:0,addressName:"全部区域"},g={store:s.storeFn,created:function(){var e=this,t=JSON.parse(this.$query.trans||{}),a=this.$query.locationid?this.$query.locationid:"",s=this.$query.address,r=this.$query.id?this.$query.id:"",i="true"===this.$query.isSubscribeCar,o="true"===this.$query.locAddCartDirect;this.showArrivalNotice="true"===this.$query.showArrivalNotice,this.itemType=this.$query.itemType,this.favorablerate=this.$query.favorablerate,o&&wx.setNavigationBarTitle({title:"门店"}),s=s?JSON.parse(decodeURIComponent(s)):[];var n=t.currentSelect||this.setSelectInfo(t.skuProps),h=t.goodsNum.value,u=t.priceObj;this.setData({venderId:t.venderId,locGroupId:t.locGroupId,sku:t.sku,priceObj:u,locationid:a,choseShopId:r,"otherData.choosed":!!r,"address.names":s,currentSelect:n,goodsNum:h,goodsNumLimit:t.goodsNum.limit,image:t.image,isNullStock:t.isNullStock,isSubscribeCar:i,locAddCartDirect:o,isLocShopNewLinkEnable:t.isLocShopNewLinkEnable},function(){e.init()}),c.default.JD.events.listen("item.main.addShopCartRes",function(t){e.showAddCartRes(t)}),this.scrollNav=d.throttle(this.scrollNav,100)},onShow:function(){},destroyed:function(){var e=this.data,t={goodsNum:e.goodsNum,sku:e.sku};c.default.JD.events.remove("item.chooseShop.addCart"),c.default.JD.events.remove("item.main.addShopCartRes"),this.data.locAddCartDirect||c.default.JD.events.trigger("item.chooseShop.updateShopInfo",t)},methods:{onPageScroll:function(e){this.scrollNav()},onReachBottom:function(){var e=this,t=this.data,a=t.page,s=t.locationid;a.index<a.total&&this.setData({"page.index":a.index+1},function(){e.render(s)})},init:function(){var e=this;return a(p.mark(function t(){var a,s,i,o,d,n;return p.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("二级页面灰度接口开始"),t.prev=1,t.next=4,(0,u.get_trade_config)();case 4:a=t.sent,l.changeData.grayList=a.body.wmConfig.data,t.next=11;break;case 8:t.prev=8,t.t0=t.catch(1),l.changeData.grayList=[];case 11:s=e.data,i=s.venderId,o=s.locGroupId,d=s.locationid,n=s.address,(0,r.getShopAllAddr)(i,o).then(function(t){e.areas=t,e.setData({"areaData.provinces":t.map(function(e){return{addressId:e.addressId,addressName:e.addressName}})}),!d||n.names&&n.names.length||e.setAddressName(t,d),e.getLocat(d)}).catch(function(t){e.setData({isError:!0,errorCode:t.code||"-30"})});case 13:case"end":return t.stop()}},t,e,[[1,8]])}))()},setAddressName:function(e,t){if(e&&t){var a=t.split("-"),s=+a[0],r=+a[1],i=+a[2],o="全部区域",d="全部区域",n="全部区域";e.forEach(function(e){if(e.addressId==s){o=e.addressName||"全部区域";var t=e.childNodes;r&&t&&t.forEach(function(e){if(e.addressId==r){d=e.addressName||"全部区域";var t=e.childNodes;i&&t&&t.forEach(function(e){e.addressId==i&&(n=e.addressName||"全部区域")})}})}}),this.setData({"address.names":[o,d,n]})}},getLocat:function(e){var t=this;wx.getLocation({type:"gcj02",success:function(a){var s=a.longitude,i=a.latitude,o=s+","+i;t.setData({coords:o}),e?t.initAddress(e):(0,r.changelnglat)(s,i).then(function(e){var a=e.body.addressInfo,s=void 0===a?{}:a,r=s.provinceId,i=s.cityId,o=s.cityName,d=s.countyName,n=s.provinceName,c=r+"-"+i+"-0";if(n&&o&&d){var h=[n,o,"全部区域"];t.setData({"address.names":h}),t.initAddress(c)}}).catch(function(e){t.setData({isError:!0,errorCode:e.code||"-30"})})},fail:function(a){if(e)t.initAddress(e);else{var s=i.getAddress(),r=s.areaId,o=s.areaName;o=o.split(/_/g).filter(function(e){return""!==e}),r=r.replace(/_/g,"-"),t.setData({"address.names":o}),t.initAddress(r)}}})},initAddress:function(e){var t=e.split("-"),a=+t[0],s=+t[1],r=+t[2],i=[a,s,r],o=void 0,d=void 0;if("0"==r?(o=2,d=s):(o=3,d=r),"0"==s&&(o=1,d=a),this.setData({"page.level":o,"page.addrId":d,"address.ids":i}),this.render(e,!1,!0),s>0){var n=this.getAddressData(0,0,[a],this.areas),c=this.getAddressData(1,0,[a,s],this.areas);this.setData({"areaData.cities":n,"areaData.districts":c})}else{var h=this.getAddressData(0,0,[a],this.areas);this.setData({"areaData.cities":h})}},render:function(e){var t=this,a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],s=arguments.length>2&&void 0!==arguments[2]&&arguments[2],i=this.data,o=i.page,d=i.venderId,n=i.locGroupId,h=i.locShops,u={venderid:d,shopgroupid:n,page:o.index,addressid:o.addrId,level:o.level};(0,r.getShopListById)(u).then(function(r){var i={},o=[],d=r.itemList;if(d&&d.length){if(h&&h.length>0&&!a){var n=h.map(function(e){return e.storeId});d=d.filter(function(e){return!n.includes(e.storeId)})}d.forEach(function(e){e.id=e.storeId,i[e.id]=null,o.push(e.id)})}if(0===d.length&&s&&e){var u=e.split("-");if("0"==u[2]){var l=u[0]+"-0-0";return t.setData({"address.names[1]":"全部区域","address.names[2]":"全部区域","address.ids":[u[0],"0","0"],"page.level":1,"page.addrId":u[0]}),t.render(l)}}var p=a?d:h.concat(d);t.setData({locShops:p||[],locationid:e,shopPrices:i,isError:!1,"page.total":r.totalPage}),a&&wx.pageScrollTo({scrollTop:0,duration:0}),o.length&&t.scrollNav(),a&&(t.data.locAddCartDirect||c.default.JD.events.trigger("item.chooseShop.choose"),t.setData({choseShopId:"","otherData.choosed":!1})),t.scrollIds=[]}).catch(function(e){t.setData({isError:!0,errorCode:e.code||"-30"})})},openMap:function(e){var t=e.currentTarget.dataset,a=t.coords,s=t.fulladdr,r=a.split(","),i=+r[0],o=+r[1];wx.openLocation({latitude:i,longitude:o,address:s,name:s,scale:28,success:function(e){console.log(e)}})},makePhone:function(e){var t=e.currentTarget.dataset.phone;wx.makePhoneCall({phoneNumber:t})},shopDetail:function(e){var t=this.data,a=t.sku,s=t.venderId,r=t.isLocShopNewLinkEnable,i=e.currentTarget.dataset,o=i.id,d=i.coords.split(","),n="https://md-mobile.jd.com/storefromwxmobileqq/storeInfoloc?skuId="+a+"&venderId="+s+"&storeId="+o+"&lat="+ +d[0]+"&lng="+ +d[1],c="https://tostore-pro.pf.jd.com/#/pages/index/index?storeId="+o+"&venderId="+s+"&skuId="+a+"&appId="+s+"&source=h5";h.gotoUrl(this,{url:r?c:n})},onAddrChange:function(e){var t=e.idList.slice(),a=e.nameList.slice();3==t.length&&(t.push(0),a.push(""));var s={province:e.nameList[0],city:e.nameList[1]||"全部区域",district:e.nameList[2]||"全部区域"},r={province:e.idList[0],city:e.idList[1]||0,district:e.idList[2]||0};this.setData({address:s,addressId:r}),this.render(e.idList.join("-"))},choseShop:function(e){if(!this.data.locAddCartDirect){var t=e.currentTarget.dataset,a=t.phone,s=t.name,r=t.addr,i=t.id,o=t.locationid,d=t.price,h=t.len,u=t.coordinate,l=t.businesstime,p=encodeURIComponent(JSON.stringify(this.data.address.names)),f={phone:a,name:s,addr:r,id:i,locationid:o,price:d,address:p,len:h,coordinate:u,businesstime:l},g=this.data.price;d?this.setData({choseShopId:i,"otherData.choosed":!!i,price:d}):this.setData({choseShopId:i,"otherData.choosed":!!i,price:g}),c.default.JD.events.trigger("item.chooseShop.choose",f),n.set("choseShop"+this.data.sku,r+"----"+s+"----"+a+"----"+o+"----"+i+"----"+p+"----"+h+"----"+u+"----"+l)}},refresh:function(e){this.init()},chooseArea:function(e){var t=e.target.dataset.level;t==this.data.activeLevel&&this.data.activePicker?this.closePicker():this.setData({activeLevel:t,activePicker:!0})},pickerDidChange:function(e){for(var a,s=+e.target.dataset.level,r=+e.target.dataset.value,i=e.target.dataset.name,o=["cities","districts"],d=[],n=[],c=0;c<s;c++)d.push(this.data.address.ids[c]),n.push(this.data.address.names[c]);if(d.push(r),n.push(i),d.length<3)for(var h=d.length,u=0;u<3-h;u++)d.push(0);if(n.length<3)for(var l=n.length,p=0;p<3-l;p++)n.push("全部区域");var g=0==r?s:s+1,v=0==r?1==s?d[0]:d[1]:r;if((0==s||1==s&&0==r)&&this.setData({"areaData.districts":[f]}),2==s||0==r)return this.setData({"address.ids":d,"address.names":n,"page.level":g,"page.addrId":v,"page.index":1}),void this.closePicker();var m=this.getAddressData(s,0,d,this.areas);this.setData((a={activeLevel:s+1},t(a,"areaData."+o[s],m),t(a,"address.ids",d),t(a,"address.names",n),t(a,"page.level",g),t(a,"page.addrId",v),t(a,"page.index",1),a))},closePicker:function(){var e=this.data.address.ids.join("-");this.setData({activePicker:!1}),e!==this.data.locationid&&this.render(e,!0)},getAddressData:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,a=arguments[2],s=arguments[3],r=a[t],i=s.find(function(e){return e.addressId==r}),o=i?i.childNodes:[];return e==t?[f].concat(o):this.getAddressData(e,t+1,a,o)},backToLevel3:function(){this.setData({activeLevel:2})},minusGoodsNum:function(e){var t=e.target.dataset.limit,a=+this.data.goodsNum;a=a<=t?t:--a,this.setData({goodsNum:a})},plusGoodsNum:function(){var e=+this.data.goodsNum;e=e>=200?200:++e,this.setData({goodsNum:e})},showSkuLayer:function(){this.setData({showSkuLayerFlag:!0})},handleSkuLayerClose:function(){this.setData({showSkuLayerFlag:!1})},handleSkuChange:function(e){var t=e.detail,a=t.info,s=t.num,r=t.sInfo;a.sku!==this.data.sku?(this.setData({image:a.cover,price:a.price,plusPrice:a.otherPrice&&a.otherPrice||"",goodsNum:s,sku:a.sku,showSkuLayerFlag:!1,currentSelect:a.text}),this.render(this.data.locationid,!0),c.default.JD.events.trigger("item.chooseShop.changeSku",r)):this.setData({goodsNum:s,showSkuLayerFlag:!1})},setSelectInfo:function(e){if(e&&e.length){var t=[];return e.forEach(function(e){e.current&&e.value.length>1&&t.push(e.current)}),t.join("，")}return""},addtocart:function(){this.data.choseShopId||this.data.locAddCartDirect?c.default.JD.events.trigger("item.chooseShop.addCart"):o.show({icon:o.ICON.WARNING,content:"请选择门店",page:this})},showAddCartRes:function(e){o.show({icon:1==e?o.ICON.SUCCESS:o.ICON.ERROR,content:1==e?"添加成功":"添加失败",page:this})},buy:function(){if((this.data.choseShopId||this.data.locAddCartDirect)&&this.data.sku){var e=[this.data.sku,this.data.choseShopId||"",this.data.goodsNum||1,this.data.sku,"1,0,0"];h.gotoUrl(this,{url:"/pages/pay/index/index",params:{commlist:e.join(",")}})}else o.show({icon:o.ICON.WARNING,content:"请选择门店",page:this})},lookLike:function(){var e=this.data,t="https://wqs.jd.com/search/searchsimilar.shtml?sceneid=18&sku="+e.sku+"&jp="+e.price;this.$report("DETAIL_LOOK_SIMILAR_BUTTON"),this.$goto("/pages/h5/index",{url:t})},stockNotice:function(e){var t=this.data.sku,a=this.itemType;this.$report("DETAIL_STOCK_NOTICE"),this.$goto("/pages/item_v2/subPackages/pages/arriveNotice/index",{sku:t,itemType:a})},subscribeCar:function(){var e=this.data,t=e.sku,a=e.choseShopId,s=void 0===a?"":a,r="https://wq.jd.com/pinbind/pintokenredirect?biz=carbrand&url="+encodeURIComponent("https://carbrand.jd.com/m/html/reservationCar.html?skuId="+t+"&storeId="+s);this.$goto("/pages/h5/index",{url:r})},scrollIds:[],scrollNav:function(){var e=this;this.data.locAddCartDirect||wx.createSelectorQuery().selectViewport().boundingClientRect(function(t){wx.createSelectorQuery().selectAll(".jsScrolling").boundingClientRect(function(a){a&&a.filter(function(e){return e.top<t.height+200}).forEach(function(t,a){var s=t.dataset.id;e.scrollIds.indexOf(s)>-1||(e.scrollIds.push(s),e.renderPrices(s))})}).exec()}).exec()},renderPrices:function(e){var t=this;(0,r.getPriceInfo)(this.data.sku,e).then(function(e){if(Object.keys(e).length){var a=Object.assign({},t.data.shopPrices);a[e[0].storeid]=e[0].p>0?e[0].p:"",t.setData({shopPrices:a})}})}}};exports.default=g;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/chooseShop/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/chooseShop/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){return{state:{address:{ids:[],names:[]},didReady:!1,locShops:[],sku:"",venderId:"",locGroupId:"",choseShopId:"",locationid:"",isError:!1,errorCode:"",activeLevel:"0",activePicker:!1,shopPrices:{},priceObj:{},currentSelect:"",goodsNum:"",goodsNumLimit:0,image:"",showSkuLayerFlag:!1,coords:"",isNullStock:!1,otherData:{offline:!0,choosed:!1},isSubscribeCar:!1,locAddCartDirect:!1,areaData:{provinces:{},cities:{},districts:{},counties:{}},page:{index:1,total:0},showArrivalNotice:!0},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/chooseShop/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/gift/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../itemBase/js/util/util.js"),o=require("./store.js"),i=t(require("../../../../../common/fe_helper")),r=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../../common/wxcontext.js")),s=t(require("../../../../../common/toast/toast.js")),n={store:o.storeFn,created:function(){var t=this.$query,o=t.d,r=t.c,n=t.o;if(!o&&!r)return s.show({icon:s.ICON.WARNING,content:"参数错误"}),void(this.timeoutId=this.$setTimeout(function(){(0,e.goBack)()},1500));try{var a=[],u=[],c={};o&&(a=JSON.parse(i.decode(o))),r&&(u=JSON.parse(i.decode(r))),n&&(c=JSON.parse(i.decode(n))),a.forEach(function(t){t.img=i.getImg(t.img||"jfs/t1264/236/181850154/1105/14bba6c8/5509488cN2093c2a9.png",150)}),this.list=a,this.coupon=u,this.options={name:c.name,isPlus:c.isPlus,hasGift:c.hasGift}}catch(t){s.show({icon:s.ICON.WARNING,content:"JSON.parse error"}),this.timeoutId=this.$setTimeout(function(){(0,e.goBack)()},1500)}},onShow:function(){},destoryed:function(){this.$clearTimeout(this.timeoutId)},methods:{modalTip:function(t){var e="";switch(t.currentTarget.dataset.type){case"openPlusTip":e="请到“微信-发现-购物-个人中心”进行PLUS会员开通。"}e&&r.default.showModal({title:"",content:e,showCancel:!1,confirmColor:"#3CC51F"})},gotoDetail:function(t){var o={sku:t.currentTarget.dataset.sku};(0,e.gotoUrl)(this,{xcx:{url:"/pages/item/detail/detail",params:o},h5:{url:"https://wqitem.jd.com/item/view",params:o}})}}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/gift/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/gift/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){return{state:{list:[],coupon:[],options:{name:"",isPlus:!1,hasGift:!1}},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/gift/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/giftPool/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./store.js"),t=getApp(),o={store:e.storeFn,created:function(){var e=this.$query,o=e.name,r=e.price,s=e.cover,i=e.num,a=e.flag,n=e.pageKey;this.goods={name:o,price:r,cover:s,num:i},this.poolList=t.itemPoolList,this.flag="true"==a,this.pageKey=n},onShow:function(){},destoryed:function(){delete t.itemPoolList},data:{},computed:{},watch:{},methods:{}};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/giftPool/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/giftPool/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){return{state:{goods:{},flag:!1,poolList:[],pageKey:""},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/giftPool/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/ldp/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./store.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext.js")),r={store:e.storeFn,created:function(){this.vsc=this.$query.vsc},methods:{onCancel:function(){t.default.navigateBack()}}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/ldp/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/ldp/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){return{state:{vsc:[]},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/ldp/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/pricereduceNotice/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PTAG={CLICK_BTN_NOTICEME:"7418.25.4",CLICK_DIALOG_BTN_SET_NOTICE:"7418.25.6",CLICK_DIALOG_SET_NOTICE_AGAIN:"7418.25.11",CLICK_WXAUTH_ALLOW:"7418.25.25",CLICK_WXAUTH_CANCEL:"7418.25.26",EXPOSURE_PAGE:"7418.25.3",EXPOSURE_DIALOG_SET_NOTICE:"7418.25.5",EXPOSURE_TOAST_SET_NOTICE_FAIL:"7418.25.7",EXPOSURE_TOAST_SET_NOTICE_SUCCESS:"7418.25.8",EXPOSURE_DIALOG_SET_NOTICE_FAIL:"7418.25.9",EXPOSURE_DIALOG_LOW_VERSION:"7418.25.12",EXPOSURE_DIALOG_GUIDE_SET:"7418.25.24"};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/pricereduceNotice/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/pricereduceNotice/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function r(e){return d.changeData.grayList.indexOf(e)>-1}function t(){var e=s.getCookie("wq_addr"),r=e?e.split("|"):[];return[r[0]||"0",r[1]||"19_1607_3155_0",r[2]||"广东_深圳市_南山区_",r[3]||""]}function o(e,r){var n={addr:t()[1].replace(/_/g,"-"),sku:e,price:r,src:"item",pin:encodeURIComponent((0,m.gUserData)().pin),r:Math.random()};return a.getLoginPromise().then(function(){return(0,c.request)({url:p.subscribe,data:n})}).then(function(t){var n=t.body;return"13"==n.errcode?a.doLogin().then(function(){return o(e,r)}):0==n.errcode&&n.result?1==n.result.resultCode&&n.result.templateId?n.result.templateId:Promise.reject(n.result.resultCode):Promise.reject(null)})}function n(e){var r=t()[1],o=Object.assign({},e,{addr:r,r:Math.random()});return a.getLoginPromise().then(function(){return(0,c.request)({url:p.autoBuy,data:o})}).then(function(r){var t=r.body;return"13"==t.errcode?a.doLogin().then(function(){return n(e)}):0==t.errcode&&t.result?1==t.result.resultCode&&t.result.templateId?t.result.templateId:Promise.reject(t.result.resultCode):Promise.reject(null)})}function u(e){return a.getLoginPromise().then(function(){return r("/ware/event/FavCommAdd")?(0,c.request)({url:l.skuFav,data:{commId:e,skuId:e,t:(new Date).getTime()}}):(0,c.request)({url:p.skuFav,data:{commId:e,callback:"skuFavCallbck",r:Math.random()}})}).then(function(r){var t=r.body;return"9999"==t.iRet?a.doLogin().then(function(){return u(e)}):["0","3","16"].includes(t.iRet)?"success":"fail"}).catch(function(e){return"fail"})}function i(e){return c.request.get({url:r("/ware/notify/isSupportOrder")?l.supportAutoBuy:p.supportAutoBuy,data:{callback:"supportAutoBuyCB",sku:e}}).then(function(r){var t=r.body,o=void 0===t?{}:t;return 0===o.errcode&&1===o.result||13===o.errcode&&a.doLogin().then(function(){return i(e)})}).catch(function(e){return!1})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.subscribePricereduce=o,exports.subscribeAutoBuy=n,exports.getReceiverInfo=function(){return a.getLoginPromise().then(function(){return(0,c.request)({url:r("/ware/notify/getUserUsualAddress")?l.receiverInfo:p.receiverInfo,data:{callback:"notifyCB",r:Math.random()}})}).then(function(e){var r=e.body;return 0===r.errcode&&r.result&&r.result.length>0?(r.result.forEach(function(e){e.adid=e.id,e.addrfull=e.address}),r.result):[]}).catch(function(){return[]})},exports.getItemPrice=function(e){var r=t()[1],o={skus:e,command:2,source:"wxapp_reducepricenotice",priceinfo:"1",area:r,pin:encodeURIComponent((0,m.gUserData)().pin)};return(0,c.request)({url:p.getPrice,data:o}).then(function(r){var t=r.body;return 0==t.errcode&&t.priceinfo&&0==t.priceinfo.errcode&&t.priceinfo.data?t.priceinfo.data[e]:null}).catch(function(e){return null})},exports.skuFav=u,exports.getPPMS=function(e,r){var t=r?"pgxcx":"xcx",o=2==e?"newpg":1==e?"oldpg":"normal";return c.request.get({url:p.ppms}).then(function(e){var r=e.body,n=void 0===r?{}:r,u=!1;return(n&&n.data||[]).forEach(function(e){var r=e.channel&&e.channel.split(";")||[],n=e.itemType&&e.itemType.split(";")||[];r.includes(t)&&n.includes(o)&&"dropNoticeOrder"==e.key&&(u=!0)}),u}).catch(function(e){return!1})},exports.supportAutoBuy=i;var c=require("../../../itemBase/js/model/request"),a=e(require("../../../../../common/login/login")),s=e(require("../../../../../common/cookie-v2/cookie")),d=require("../../../common/grayscale/data"),m=require("../../../../../common/userinfo_wqvue"),p={receiverInfo:"//wq.jd.com/commodity/notify/GetReceiverInfo",subscribe:"https://wq.jd.com/commodity/notify/SubscribePrice",autoBuy:"https://wq.jd.com/commodity/notify/PriceOrder",getPrice:"https://wq.jd.com/commodity/skudescribe/get",skuFav:"//wq.jd.com/fav/comm/FavCommAdd",ppms:"https://storage.360buyimg.com/static-common/xcx_ppms/item_v2/ppms.pagev36958.json",supportAutoBuy:"//wq.jd.com/commodity/notify/IsSupportOrder"},l={receiverInfo:"https://beta-api.m.jd.com/ware/notify/getUserUsualAddress",skuFav:"https://beta-api.m.jd.com/ware/event/FavCommAdd",supportAutoBuy:"https://beta-api.m.jd.com/ware/notify/isSupportOrder"};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/pricereduceNotice/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/suit/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("./store.js"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&(e[s]=t[s]);return e.default=t,e}(require("../../../../../common/toast/toast.js")),s=getApp(),r={store:t.storeFn,created:function(){if(this.entries=s.tempSuitListData||[],!this.entries&&this.entries.length)return e.show({page:this,content:"数据未找到"});this.packList=s.tempSuitPacksData&&s.tempSuitPacksData.packList||[]},onShow:function(){},destoryed:function(){delete s.tempSuitListData},data:{},computed:{},watch:{},methods:{}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/suit/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/suit/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.storeFn=function(){return{state:{entries:[],packList:{}},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/suit/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/yuyueResult/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PTAG={CLICK_BTN_VIEW_YUYUE:"7418.24.5",CLICK_BTN_NOTICEME:"7418.24.6",CLICK_WXAUTH_ALLOW:"7418.24.14",CLICK_WXAUTH_CANCEL:"7418.24.15",CLICK_BTN_SET_AGAIN:"7418.24.10",EXPOSURE_PAGE_SUCCESS:"7418.24.3",EXPOSURE_PAGE_FAIL:"7418.24.4",EXPOSURE_TOAST_SET_SUCCESS:"7418.24.7",EXPOSURE_DIALOG_GUIDE_SET:"7418.24.13",EXPOSURE_DIALOG_SET_NOTICE_FAIL:"7418.24.8",EXPOSURE_DIALOG_LOW_VERSION:"7418.24.11"};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/yuyueResult/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/yuyueResult/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(o){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments[2];return t.getLoginPromise().then(function(){return r.request.get({url:"https://wq.jd.com/bases/yuyue/itemsubscribe",data:{skuId:o,addrid:s,isdraw:n,callback:"itemsubscribeCallback"},ump:{ret:"retCode",bizId:3001,opId:400,errBizId:3001,errOpId:400,reportHook:function(e){if(0==e.retCode&&e.list&&Array.isArray(e.list)){var r=e.list[0];return{code:r.replyCode,message:r.replyMsg}}return 0!=e.retCode?{code:e.retCode,message:e.retMsg}:{code:1,message:"response data list error"}}}})}).then(function(r){var s=r.body;return"13"==s.retCode?t.doLogin().then(function(){return e(o)}):s}).catch(function(e){})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.loadYuyueData=e;var r=require("../../../itemBase/js/model/request"),t=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../../../common/login/login.js"));
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/yuyueResult/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/yuyueResult/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}function e(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var i=e(require("./store")),a=t(require("../../../../../common/subscribe-guider/helper")),s=t(require("../../../../../common/toast/toast")),o=t(require("../../../../../common/biz")),n=e(require("../../../../../api/Ptag/report_manager_wqvue")),u=require("./constant"),r=t(require("../../../../../common/cookie-v2/cookie")),c=require("../../../../../common/global_config"),l=require("../../../common/grayscale/data"),h="2"==r.getCookie("wxapp_type"),d={show:!0,hideIcon:!0,titleMsg:"设置提醒失败",smallMsg:"我们将无法通过小程序服务通知提醒您，如需接收提醒，请重新设置",confirmBtnTxt:"重新设置",cancelBtnTxt:"暂不"},g={store:i.default,methods:{init:function(){var t=this.$query,e=t.sku,i=t.addrid,a=t.isYuyueDraw;l.changeData.grayList.push("/deal/mshopcart/addcmdy"),this.isYuyueDraw=!(!this.isPingouXcx||!a),e?(this.noticeDialogTitle=this.isYuyueDraw?"抽签结果提醒":h?"商品开售提醒":"活动开始提醒",this.loadData(e,i,this.isYuyueDraw?"1":"")):this.goback()},gotoYuyue:function(){n.default.addPtag(u.PTAG.CLICK_BTN_VIEW_YUYUE);this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/my/preorder/mypreorder_v1.shtml?ptag=38723.2.1"})},goback:function(){this.$setTimeout(function(){wx.navigateBack({delta:1})},700)},noticeMe:function(){if(1!=this.noticeStatus){n.default.addPtag(u.PTAG.CLICK_BTN_NOTICEME);var t=wx.canIUse("requestSubscribeMessage"),e=[this.templateId],i=this;if(t){var r=Date.now(),c="开启通知，可收到"+this.noticeDialogTitle;a.delayShow({tplCount:e.length,title:c},800),wx.requestSubscribeMessage({tmplIds:e,success:function(t){a.hide();var e=t[i.templateId],c=Date.now()-r<=800;o.setWxappSubscriBeauth(e,i.activeId,1),"accept"===e?(c||n.default.addPtag(u.PTAG.CLICK_WXAUTH_ALLOW),i.noticeStatus=1,s.show({icon:s.ICON.SUCCESS,content:"成功设置提醒"}),n.default.addPtagExposure(u.PTAG.EXPOSURE_TOAST_SET_SUCCESS)):c?(i.showNoticeDialog=!0,n.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_GUIDE_SET)):(n.default.addPtag(u.PTAG.CLICK_WXAUTH_CANCEL),n.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_SET_NOTICE_FAIL),i.dialog=Object.assign({},d,{onConfirm:function(){n.default.addPtag(u.PTAG.CLICK_BTN_SET_AGAIN),i.noticeMe()}}))},fail:function(t){a.hide(),i.showNoticeDialog=!0,n.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_SET_NOTICE_FAIL)}})}else this.dialog.show=!0,n.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_LOW_VERSION)}},onDialogConfirm:function(){this.dialog.show=!1,this.dialog.onConfirm&&this.dialog.onConfirm()},onDialogCancel:function(){this.dialog.show=!1,this.dialog.onCancel&&this.dialog.onCancel()},onCloseMod:function(){this.showNoticeDialog=!1},retrySubscribe:function(){var t=this;wx.showLoading({title:"排队中"}),this.$setTimeout(function(){t.init()},1e3)},getGrayData:function(){return(0,c.globalConfigGet)("item").then(function(t){return console.log("立即预约接口数据",t),!!(t&&t.grayscale&&t.grayscale.changeSubscribe)}).catch(function(t){return!1})},getMainData:function(){var t=this;this.getGrayData().then(function(e){l.changeData.grayList=e?["/bases/yuyue/itemsubscribe"]:[],t.init(),console.log("预约接口成功",e,l.changeData.grayList)}).catch(function(e){l.changeData.grayList=[],t.init(),console.log("预约接口失败",e,l.changeData.grayList)})}},created:function(){this.getMainData()},computed:{resultTime:function(){return 0==this.resultStatus||3==this.resultStatus||4==this.resultStatus?"":this.isYuyueDraw?(~this.saleStartTime.indexOf(":")?"抢购开始时间：":"")+this.saleStartTime:(~this.saleStartTime.indexOf(":")?"开抢时间：":"")+this.saleStartTime},resultTitle:function(){return 0==this.resultStatus?"":1==this.resultStatus||3==this.resultStatus||4==this.resultStatus?this.replyMsg:"预约失败！请重新预约！"},resultText:function(){return 0==this.resultStatus||3==this.resultStatus||4==this.resultStatus?"":1==this.resultStatus?this.isYuyueDraw?"中签才可抢购，打开消息通知，可及时获取抽签结果":"点击下方“开抢前提醒我”设置提醒，我们可在商品开抢前通过小程序服务通知提醒您":this.replyMsg?"原因: "+this.replyMsg:""},noticeBtnEnable:function(){return 0==this.noticeStatus?"":"disabled"},noticeBtnText:function(){return this.isYuyueDraw?0==this.noticeStatus?"打开消息通知":"已开启提醒":0==this.noticeStatus?"开抢前提醒我":"已开启开抢提醒"}}};exports.default=g;
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/yuyueResult/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item_v2/subPackages/pages/yuyueResult/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=require("./model"),r=e(require("../../../../../common/wxcontext")),s=e(require("../../../../../api/Ptag/report_manager_wqvue")),i=require("./constant"),a=require("../../../itemBase/js/handler/action");exports.default=function(){return{state:{isPingouXcx:"2"==r.default.JD.cookie.get("wxapp_type"),noticeStatus:0,resultIcon:"icon_wait",saleStartTime:"",replyMsg:"",resultStatus:0,templateId:"",activeId:"",dialog:{show:!1,selfIconCls:"icon_fail",titleMsg:"无法设置提醒",smallMsg:"您的微信版本过低，无法设置小程序提醒，请注意短信提醒",confirmBtnTxt:"知道了",onCancel:null},showNoticeDialog:!1,noticeDialogTitle:""},actions:{loadData:function(e,r,l){var o=this;(0,t.loadYuyueData)(e,r,l).then(function(e){if(wx.hideLoading(),0==e.retCode&&e.list&&e.list.length){var t=e.list[0];if(~" 6 7 8 9 ".indexOf(t.replyCode)){if("1"==t.addCart){var r=getCurrentPages(),l=(r[r.length-1]||{}).$query||{},u=l.ycServiceId,n=void 0===u?"":u,c=l.ybServiceId,d=void 0===c?"":c,p=l.homeServiceId,g=void 0===p?"":p,f=l.homeBrsServiceId,S=void 0===f?"":f,y=l.buyNum,v=void 0===y?1:y,m=function(e){return e?e.split(",").map(function(e){return{id:e}}):""};(0,a.addCart)({sku:t.skuId,buyNum:v,services:{ycServices:m(n),extServices:m(d),jdServices:m(g),homeBrs:m(S)}},{}).then(function(e){9!=t.replyCode&&(o.replyMsg+="，商品已加入购物车")})}o.resultStatus=1,s.default.addPtagExposure(i.PTAG.EXPOSURE_PAGE_SUCCESS),o.resultIcon="icon_success",o.templateId=e.templateId,o.activeId=t.activeId,o.replyMsg=t.replyMsg}else"22"==t.replyCode?(o.resultStatus=4,o.replyMsg=t.replyMsg||"预约失败，您已超出最多购买数量，谢谢惠顾"):"10020"==t.replyCode?(o.resultStatus=4,o.replyMsg="抱歉，活动已结束，请下次再来"):(o.resultStatus=2,o.replyMsg=t.replyMsg),s.default.addPtagExposure(i.PTAG.EXPOSURE_PAGE_FAIL),o.resultIcon="icon_fail";o.saleStartTime=t.saleStartTime}else o.resultIcon="icon_fail","40000"==e.retCode?(o.resultStatus=3,o.replyMsg=e.retMsg||"活动太火爆，没挤进去，请重新预约"):o.resultStatus=2}).catch(function(e){wx.hideLoading(),o.resultIcon="icon_fail",o.resultStatus=2})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/item_v2/subPackages/pages/yuyueResult/store.js'});$gwx24_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_0 || [];
function gz$gwx24_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doublePrice'])
Z([3,'price_double_warp'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'plusPrice']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'specialPrice']]])
Z([[7],[3,'showGuide']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'==='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'samPrice']]])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'sfpPrice']]])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isNupPriceShow']],[[7],[3,'extraPriceFlag']]],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'nupPrice']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'sdnpPrice']]])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'stpPrice']]])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'fmpPrice']]],[[2,'!'],[[7],[3,'isPingouXcx']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'vdpPrice']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extraPriceFlag']],[[6],[[7],[3,'info']],[3,'priceObj']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'priorityPrice']],[1,'rpPrice']]])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLinePrice']],[[6],[[7],[3,'info']],[3,'isNormalAct']]],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'marketPrice']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showLinePrice']],[[2,'!'],[[6],[[7],[3,'info']],[3,'isNormalAct']]]],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'linePrice']]])
Z([[7],[3,'underTips']])
Z([3,'item'])
Z([[2,'>'],[[6],[[7],[3,'underTips']],[3,'length']],[1,0]])
Z([3,'jxSpecialPrice'])
Z([[7],[3,'afterDiscountPrice']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isJxQdxc']],[[7],[3,'fanxian']]],[[6],[[7],[3,'fanxian']],[3,'amountDesc']]])
Z([a,[3,'priceArea '],[[7],[3,'priceLayoutClass']]])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'priceObj']],[[6],[[6],[[7],[3,'info']],[3,'priceObj']],[3,'price']]])
Z([3,'price-item price_main adaption_color_red'])
Z([[2,'=='],[[7],[3,'priceLayoutClass']],[1,'sku-layer']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'afterDiscountPrice',[[7],[3,'afterDiscountPrice']]],[[8],'priceLayoutClass',[[7],[3,'priceLayoutClass']]]],[[8],'fanColor',[[7],[3,'fanColor']]]],[[8],'afterDiscountPrevText',[[7],[3,'afterDiscountPrevText']]]],[[8],'isJxQdxc',[[7],[3,'isJxQdxc']]]],[[8],'fanxian',[[7],[3,'fanxian']]]])
Z(z[21])
Z(z[28])
Z(z[21])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'isNupPriceShow',[[7],[3,'isNupPriceShow']]],[[8],'priceMark',[[7],[3,'priceMark']]]],[[8],'info',[[7],[3,'info']]]],[[8],'extraPriceFlag',[[7],[3,'extraPriceFlag']]]],[[8],'vdpPriceIcon',[[7],[3,'vdpPriceIcon']]]],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]]],[[8],'showGuide',[[7],[3,'showGuide']]]],[[8],'showLinePrice',[[7],[3,'showLinePrice']]]],[[8],'underTips',[[7],[3,'underTips']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_0=true;
var x=['./pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml'];d_[x[0]]={}
d_[x[0]]["doublePrice"]=function(e,s,r,gg){
var z=gz$gwx24_XC_0_1()
var b=x[0]+':doublePrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
else if(_oz(z,5,e,s,gg)){xC.wxVkey=3
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
}
else if(_oz(z,7,e,s,gg)){xC.wxVkey=4
}
else if(_oz(z,8,e,s,gg)){xC.wxVkey=5
var cF=_v()
_(xC,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
else if(_oz(z,10,e,s,gg)){xC.wxVkey=6
var hG=_v()
_(xC,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
else if(_oz(z,12,e,s,gg)){xC.wxVkey=7
}
else if(_oz(z,13,e,s,gg)){xC.wxVkey=8
}
else if(_oz(z,14,e,s,gg)){xC.wxVkey=9
var oH=_v()
_(xC,oH)
if(_oz(z,15,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
else if(_oz(z,16,e,s,gg)){xC.wxVkey=10
}
else if(_oz(z,17,e,s,gg)){xC.wxVkey=11
}
var cI=_v()
_(oB,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,20,aL,lK,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
return tM
}
cI.wxXCkey=2
_2z(z,18,oJ,e,s,gg,cI,'item','index','item')
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["jxSpecialPrice"]=function(e,s,r,gg){
var z=gz$gwx24_XC_0_1()
var b=x[0]+':jxSpecialPrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,22,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,23,e,s,gg)){xC.wxVkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',24,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,25,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',26,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,27,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
var hG=_oz(z,29,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],75,30)
}
else{fE.wxVkey=2
var oJ=_v()
_(fE,oJ)
var lK=_oz(z,31,e,s,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],78,30)
}
fE.wxXCkey=1
_(xC,oD)
}
var eN=_v()
_(oB,eN)
var bO=_oz(z,33,e,s,gg)
var oP=_gd(x[0],bO,e_,d_)
if(oP){
var xQ=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[0],81,22)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml'] = [$gwx24_XC_0, './pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml'];else __wxAppCode__['pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml'] = $gwx24_XC_0( './pages/item_v2/itemBase/components/itemPrice/itemPrice.wxml' );
	;__wxRoute = "pages/item_v2/itemBase/components/itemPrice/itemPrice";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/itemBase/components/itemPrice/itemPrice.js";define("pages/item_v2/itemBase/components/itemPrice/itemPrice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"item-price");
},{isPage:false,isComponent:true,currentFile:'pages/item_v2/itemBase/components/itemPrice/itemPrice.js'});require("pages/item_v2/itemBase/components/itemPrice/itemPrice.js");$gwx24_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_1 || [];
function gz$gwx24_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'=='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'newerSingleBuy']])
Z([3,'content'])
Z([[2,'&&'],[[6],[[7],[3,'dialog']],[3,'btns']],[[6],[[6],[[7],[3,'dialog']],[3,'btns']],[1,1]]])
Z([[2,'&&'],[[6],[[7],[3,'dialog']],[3,'btns']],[[6],[[6],[[7],[3,'dialog']],[3,'btns']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'dialog']],[3,'type']],[1,'yuyueDraw']])
Z([3,'yuyue_draw--container'])
Z([[6],[[7],[3,'dialog']],[3,'title']])
Z([[6],[[6],[[7],[3,'dialog']],[3,'specMsgArr']],[3,'length']])
Z(z[4])
Z([a,[3,'mod_alert_info mod_alert fixed show '],[[2,'?:'],[[6],[[7],[3,'dialog']],[3,'useNewStyle']],[1,'new_style'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'dialog']],[3,'title']],[1,'has_title'],[1,'']]])
Z(z[7])
Z([[2,'!'],[[6],[[7],[3,'dialog']],[3,'hideIcon']]])
Z([[2,'!'],[[6],[[7],[3,'dialog']],[3,'hideClose']]])
Z([3,'inner'])
Z([[6],[[7],[3,'dialog']],[3,'titleMsg']])
Z([[6],[[7],[3,'dialog']],[3,'msg']])
Z([[6],[[7],[3,'dialog']],[3,'mediumMsg']])
Z([[6],[[7],[3,'dialog']],[3,'mediumMsgs']])
Z([[6],[[7],[3,'dialog']],[3,'smallMsg']])
Z([[6],[[7],[3,'dialog']],[3,'selfMsg']])
Z([[2,'&&'],[[6],[[7],[3,'dialog']],[3,'btns']],[[6],[[6],[[7],[3,'dialog']],[3,'btns']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_1=true;
var x=['./pages/item_v2/itemBase/components/wqDialog/wqDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_1_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var cT=_n('view')
var hU=_v()
_(cT,hU)
if(_oz(z,1,e,s,gg)){hU.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',2,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,3,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,4,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(hU,oV)
}
else if(_oz(z,5,e,s,gg)){hU.wxVkey=2
var lY=_n('view')
_rz(z,lY,'class',6,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,7,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,8,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(lY,e2)
if(_oz(z,9,e,s,gg)){e2.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
_(hU,lY)
}
else{hU.wxVkey=3
var b3=_n('view')
_rz(z,b3,'class',10,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,11,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,12,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(b3,o6)
if(_oz(z,13,e,s,gg)){o6.wxVkey=1
}
var c8=_n('view')
_rz(z,c8,'class',14,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,15,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,16,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,17,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(c8,oBB)
if(_oz(z,18,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(c8,lCB)
if(_oz(z,19,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(c8,aDB)
if(_oz(z,20,e,s,gg)){aDB.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
_(b3,c8)
var f7=_v()
_(b3,f7)
if(_oz(z,21,e,s,gg)){f7.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
_(hU,b3)
}
hU.wxXCkey=1
_(fS,cT)
}
fS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/itemBase/components/wqDialog/wqDialog.wxml'] = [$gwx24_XC_1, './pages/item_v2/itemBase/components/wqDialog/wqDialog.wxml'];else __wxAppCode__['pages/item_v2/itemBase/components/wqDialog/wqDialog.wxml'] = $gwx24_XC_1( './pages/item_v2/itemBase/components/wqDialog/wqDialog.wxml' );
	;__wxRoute = "pages/item_v2/itemBase/components/wqDialog/wqDialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/itemBase/components/wqDialog/wqDialog.js";define("pages/item_v2/itemBase/components/wqDialog/wqDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"wq-dialog");
},{isPage:false,isComponent:true,currentFile:'pages/item_v2/itemBase/components/wqDialog/wqDialog.js'});require("pages/item_v2/itemBase/components/wqDialog/wqDialog.js");$gwx24_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_2 || [];
function gz$gwx24_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[2,'&&'],[[7],[3,'goods']],[[6],[[7],[3,'goods']],[3,'name']]])
Z([3,'poolIdx'])
Z([3,'pool'])
Z([[7],[3,'poolList']])
Z([[2,'!'],[[7],[3,'flag']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_2=true;
var x=['./pages/item_v2/subPackages/components/giftPool/giftPool.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_2_1()
var eFB=e_[x[0]].i
var bGB=_n('view')
_rz(z,bGB,'class',0,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,1,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_v()
_(hMB,cOB)
if(_oz(z,5,cLB,fKB,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
return hMB
}
xIB.wxXCkey=2
_2z(z,4,oJB,e,s,gg,xIB,'pool','poolIdx','')
oHB.wxXCkey=1
_(r,bGB)
_ai(eFB,x[1],e_,x[0],81,2)
var oPB=_v()
_(r,oPB)
var lQB=_oz(z,7,e,s,gg)
var aRB=_gd(x[0],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[0],82,14)
eFB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/components/giftPool/giftPool.wxml'] = [$gwx24_XC_2, './pages/item_v2/subPackages/components/giftPool/giftPool.wxml'];else __wxAppCode__['pages/item_v2/subPackages/components/giftPool/giftPool.wxml'] = $gwx24_XC_2( './pages/item_v2/subPackages/components/giftPool/giftPool.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/components/giftPool/giftPool";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/components/giftPool/giftPool.js";define("pages/item_v2/subPackages/components/giftPool/giftPool.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"gift-pool");
},{isPage:false,isComponent:true,currentFile:'pages/item_v2/subPackages/components/giftPool/giftPool.js'});require("pages/item_v2/subPackages/components/giftPool/giftPool.js");$gwx24_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_3 || [];
function gz$gwx24_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_3=true;
var x=['./pages/item_v2/subPackages/components/noticeDialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/components/noticeDialog/index.wxml'] = [$gwx24_XC_3, './pages/item_v2/subPackages/components/noticeDialog/index.wxml'];else __wxAppCode__['pages/item_v2/subPackages/components/noticeDialog/index.wxml'] = $gwx24_XC_3( './pages/item_v2/subPackages/components/noticeDialog/index.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/components/noticeDialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/components/noticeDialog/index.js";define("pages/item_v2/subPackages/components/noticeDialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component"),o=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}(require("../../../../../common/cookie-v2/cookie"));new e.JDComponent({data:{isjx:"2"==o.getCookie("wxapp_type")},properties:{title:String},methods:{closeMod:function(){this.triggerEvent("closeMod")}}},"notice-dialog");
},{isPage:false,isComponent:true,currentFile:'pages/item_v2/subPackages/components/noticeDialog/index.js'});require("pages/item_v2/subPackages/components/noticeDialog/index.js");$gwx24_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_4 || [];
function gz$gwx24_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'addressList']])
Z([[6],[[7],[3,'receiveInfo']],[3,'id']])
Z([[6],[[7],[3,'receiveInfo']],[3,'area']])
Z([3,'closeAddressLayer'])
Z([3,'switchAddress'])
Z([[7],[3,'showAddressLayerFlag']])
Z([1,true])
Z([3,'aXTnlPs6k5B1KoreYZ73wH2SJkR84ZJ2MI34FSsfv+E\x3d'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_4=true;
var x=['./pages/item_v2/subPackages/components/noticeForm/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_4_1()
var oVB=_mz(z,'AddressLayer',['addressList',0,'adid',1,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'showAddressLayerFlag',4,'showOverseaTabBar',5,'token',6],[],e,s,gg)
_(r,oVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/components/noticeForm/index.wxml'] = [$gwx24_XC_4, './pages/item_v2/subPackages/components/noticeForm/index.wxml'];else __wxAppCode__['pages/item_v2/subPackages/components/noticeForm/index.wxml'] = $gwx24_XC_4( './pages/item_v2/subPackages/components/noticeForm/index.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/components/noticeForm/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/components/noticeForm/index.js";define("pages/item_v2/subPackages/components/noticeForm/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var t=require("../../../../../bases/component"),a=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("./model"));new t.JDComponent({data:{receiveInfo:{},validate:!1,validatePrice:!0,addressList:[],showAddressLayerFlag:!1,validityArray:[{key:"ONE_WEEK",value:"一周内"},{key:"ONE_MONTH",value:"一个月内"},{key:"THREE_MONTH",value:"三个月内"}],selectedValidateKey:"ONE_WEEK",validateMap:{ONE_WEEK:"一周",ONE_MONTH:"一个月",THREE_MONTH:"三个月"},loadAddress:!1},properties:{autoBuy:Boolean,flag:String},methods:{onInputChange:function(t){var a=t.target.dataset.type;this.setData(e({},a,t.detail.value))},changeValidity:function(e){this.setData({selectedValidateKey:e.target.dataset.validatekey}),this.triggerEvent("selectedvalidatekeyChange",e.target.dataset.validatekey)},switchAddress:function(e){var t=e.detail,a=t.adid,r=t.areaName,s=t.areaId,i=this.data.addressList.filter(function(e){return e.id==a});i.length?this.setData({receiveInfo:this._clone(i[0])}):this.setData({"receiveInfo.address":r.replace(/_/g,""),"receiveInfo.addressType":2,"receiveInfo.id":0,"receiveInfo.area":s}),this.closeAddressLayer()},_clone:function(e){return JSON.parse(JSON.stringify(e))},closeAddressLayer:function(){this.setData({showAddressLayerFlag:!1})},openAddressLayer:function(){this.setData({showAddressLayerFlag:!0})},clearInput:function(t){var a=t.target.dataset.type;this.setData(e({},a,""))},getAddress:function(){var e=this;a.getReceiverInfo(this.data.flag).then(function(t){var a=t.filter(function(e){return e.isAddressDefault}),r=a[0]?a[0]:t[0]?t[0]:{};e.setData({receiveInfo:e._clone(r),addressList:t,loadAddress:!0})})}},observers:{"receiveInfo.**":function(e){this.triggerEvent("formchange",e)},autoBuy:function(e){e&&!this.data.loadAddress&&this.getAddress()}}},"notice-form");
},{isPage:false,isComponent:true,currentFile:'pages/item_v2/subPackages/components/noticeForm/index.js'});require("pages/item_v2/subPackages/components/noticeForm/index.js");$gwx24_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_5 || [];
function gz$gwx24_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[2,'&&'],[[7],[3,'entries']],[[2,'>'],[[6],[[7],[3,'entries']],[3,'length']],[1,0]]])
Z([3,'pidx'])
Z([3,'suit'])
Z([[7],[3,'entries']])
Z(z[2])
Z([[6],[[7],[3,'unfold']],[[6],[[7],[3,'suit']],[3,'reid']]])
Z([3,'idx'])
Z([[6],[[7],[3,'suit']],[3,'item']])
Z([3,'sku'])
Z([[6],[[7],[3,'soldOut']],[[6],[[7],[3,'item']],[3,'sku']]])
Z([3,'toggle'])
Z([3,'suit xlist_group'])
Z([[6],[[7],[3,'suit']],[3,'reid']])
Z(z[8])
Z(z[10])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_5=true;
var x=['./pages/item_v2/subPackages/components/suit/suit.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_5_1()
var oXB=e_[x[0]].i
var fYB=_n('view')
_rz(z,fYB,'class',0,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,1,e,s,gg)){cZB.wxVkey=1
var h1B=_v()
_(cZB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_v()
_(l5B,t7B)
if(_oz(z,6,o4B,c3B,gg)){t7B.wxVkey=1
var e8B=_v()
_(t7B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
if(_oz(z,10,xAC,o0B,gg)){cDC.wxVkey=1
}
cDC.wxXCkey=1
return oBC
}
e8B.wxXCkey=2
_2z(z,8,b9B,o4B,c3B,gg,e8B,'item','idx','sku')
}
else{t7B.wxVkey=2
var hEC=_mz(z,'view',['bindtap',11,'class',1,'data-reid',2],[],o4B,c3B,gg)
var oFC=_v()
_(hEC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_v()
_(aJC,eLC)
if(_oz(z,15,lIC,oHC,gg)){eLC.wxVkey=1
}
eLC.wxXCkey=1
return aJC
}
oFC.wxXCkey=2
_2z(z,14,cGC,o4B,c3B,gg,oFC,'item','index','')
_(t7B,hEC)
}
t7B.wxXCkey=1
return l5B
}
h1B.wxXCkey=2
_2z(z,4,o2B,e,s,gg,h1B,'suit','pidx','pidx')
}
else{cZB.wxVkey=2
}
cZB.wxXCkey=1
_(r,fYB)
_ai(oXB,x[1],e_,x[0],68,2)
var bMC=_v()
_(r,bMC)
var oNC=_oz(z,17,e,s,gg)
var xOC=_gd(x[0],oNC,e_,d_)
if(xOC){
var oPC=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
bMC.wxXCkey=3
xOC(oPC,oPC,bMC,gg)
gg.f=cur_globalf
}
else _w(oNC,x[0],69,14)
oXB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/components/suit/suit.wxml'] = [$gwx24_XC_5, './pages/item_v2/subPackages/components/suit/suit.wxml'];else __wxAppCode__['pages/item_v2/subPackages/components/suit/suit.wxml'] = $gwx24_XC_5( './pages/item_v2/subPackages/components/suit/suit.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/components/suit/suit";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/components/suit/suit.js";define("pages/item_v2/subPackages/components/suit/suit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"suit");
},{isPage:false,isComponent:true,currentFile:'pages/item_v2/subPackages/components/suit/suit.js'});require("pages/item_v2/subPackages/components/suit/suit.js");$gwx24_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_6 || [];
function gz$gwx24_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'level1'])
Z([[7],[3,'freight']])
Z([[6],[[7],[3,'level1']],[3,'title1']])
Z([3,'level2'])
Z([[6],[[7],[3,'level1']],[3,'content']])
Z([[6],[[7],[3,'level2']],[3,'title2']])
Z([3,'item'])
Z([[6],[[7],[3,'level2']],[3,'content']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_6=true;
var x=['./pages/item_v2/subPackages/freight/freight.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_6_1()
var cRC=_v()
_(r,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_v()
_(oVC,aXC)
if(_oz(z,2,cUC,oTC,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(oVC,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_v()
_(x3C,f5C)
if(_oz(z,5,o2C,b1C,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(x3C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_v()
_(o0C,aBD)
if(_oz(z,8,c9C,o8C,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
return o0C
}
c6C.wxXCkey=2
_2z(z,7,h7C,o2C,b1C,gg,c6C,'item','index','')
f5C.wxXCkey=1
return x3C
}
tYC.wxXCkey=2
_2z(z,4,eZC,cUC,oTC,gg,tYC,'level2','index','')
aXC.wxXCkey=1
return oVC
}
cRC.wxXCkey=2
_2z(z,1,hSC,e,s,gg,cRC,'level1','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/freight/freight.wxml'] = [$gwx24_XC_6, './pages/item_v2/subPackages/freight/freight.wxml'];else __wxAppCode__['pages/item_v2/subPackages/freight/freight.wxml'] = $gwx24_XC_6( './pages/item_v2/subPackages/freight/freight.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/freight/freight";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/freight/freight.js";define("pages/item_v2/subPackages/freight/freight.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/page"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../../../common/http_json"));new t.JDPage({data:{freight:[]},onLoad:function(){e.get("https://storage.360buyimg.com/static-common/xcx_ppms/item_v2/ppms.pagev31026.jsonp",{},{success:function(t){var e=[];t.data.forEach(function(t){var n={};n.title1=t.title1[0].level1,n.content=[],t.title1[0].title2.forEach(function(t){var e={};t.level2&&(e.title2=t.level2),t.content=t.content.replace(/{{/g,"").replace(/}}/g,"@#"),e.content=t.content.split("@#"),e.content.pop(),n.content.push(e)}),e.push(n),this.setData({freight:e})}.bind(this))}.bind(this)})}});
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/freight/freight.js'});require("pages/item_v2/subPackages/freight/freight.js");$gwx24_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_7 || [];
function gz$gwx24_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'arrive-container'])
Z([[7],[3,'showAutoBuy']])
Z([[7],[3,'autoBuy']])
Z([3,'onFormchange'])
Z([3,'onSelectedvalidatekeyChange'])
Z([3,'arrive'])
Z(z[1])
Z([[7],[3,'showNoticeDialog']])
Z([3,'onCloseMod'])
Z([[7],[3,'noticeDialogTitle']])
Z([[7],[3,'subsGuider']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[6],[[7],[3,'dialog']],[3,'show']])
Z([3,'onDialogCancel'])
Z([3,'onDialogConfirm'])
Z([[7],[3,'dialog']])
Z([3,'wq-dialog'])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_7=true;
var x=['./pages/item_v2/subPackages/pages/arriveNotice/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_7_1()
var eDD=e_[x[0]].i
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,1,e,s,gg)){oHD.wxVkey=1
var cJD=_mz(z,'notice-form',['autoBuy',2,'bind:formchange',1,'bind:selectedvalidatekeyChange',2,'flag',3],[],e,s,gg)
_(oHD,cJD)
}
var fID=_v()
_(xGD,fID)
if(_oz(z,6,e,s,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
oHD.wxXCkey=3
fID.wxXCkey=1
_(r,xGD)
var bED=_v()
_(r,bED)
if(_oz(z,7,e,s,gg)){bED.wxVkey=1
var hKD=_mz(z,'notice-dialog',['bind:closeMod',8,'title',1],[],e,s,gg)
_(bED,hKD)
}
var oLD=_n('subscribe-guider')
_rz(z,oLD,'props',10,e,s,gg)
_(r,oLD)
_ai(eDD,x[1],e_,x[0],27,2)
var cMD=_v()
_(r,cMD)
var oND=_oz(z,12,e,s,gg)
var lOD=_gd(x[0],oND,e_,d_)
if(lOD){
var aPD=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
cMD.wxXCkey=3
lOD(aPD,aPD,cMD,gg)
gg.f=cur_globalf
}
else _w(oND,x[0],28,14)
var oFD=_v()
_(r,oFD)
if(_oz(z,13,e,s,gg)){oFD.wxVkey=1
var tQD=_mz(z,'Wq-dialog',['bind:cancel',14,'bind:confirm',1,'dialogOpt',2,'id',3,'ref',4],[],e,s,gg)
_(oFD,tQD)
}
var eRD=_n('privacy-popup')
_(r,eRD)
bED.wxXCkey=1
bED.wxXCkey=3
oFD.wxXCkey=1
oFD.wxXCkey=3
eDD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/arriveNotice/index.wxml'] = [$gwx24_XC_7, './pages/item_v2/subPackages/pages/arriveNotice/index.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/arriveNotice/index.wxml'] = $gwx24_XC_7( './pages/item_v2/subPackages/pages/arriveNotice/index.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/arriveNotice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/arriveNotice/index.js";define("pages/item_v2/subPackages/pages/arriveNotice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}function t(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,a){function i(o,n){try{var s=t[o](n),r=s.value}catch(e){return void a(e)}if(!s.done)return Promise.resolve(r).then(function(e){i("next",e)},function(e){i("throw",e)});e(r)}return i("next")})}}var a=require("../../../../../bases/page"),i=e(require("./model")),o=e(require("../../../itemBase/js/model/baseModel.js")),n=e(require("../../../../../common/subscribe-guider/helper")),s=e(require("../../../../../common/toast/toast")),r=e(require("../../../../../common/cookie-v2/cookie")),d=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/Ptag/report_manager_wqvue")),u=require("./constant"),c=require("../../../common/grayscale/index"),l=require("../../../common/grayscale/data"),f=require("../../../common/js/util/runtime"),h="2"==r.getCookie("wxapp_type"),g={show:!0,selfIconCls:"icon_fail",titleMsg:"无法设置提醒",smallMsg:"您的微信版本过低，无法设置小程序提醒，请注意短信提醒",confirmBtnTxt:"我知道了",onCancel:null},m={show:!0,hideIcon:!0,titleMsg:"",mediumMsg:"",smallMsg:"",confirmBtnTxt:""},E={show:!0,hideIcon:!0,titleMsg:"设置提醒失败",mediumMsg:"",smallMsg:"我们将无法通过小程序服务通知提醒您，如需接收提醒，请重新设置",confirmBtnTxt:"重新设置",cancelBtnTxt:"暂不"};new a.JDPage({data:{autoBuy:!1,receiveInfo:{},validate:!1,selectedValidateKey:"ONE_WEEK",templateId:"",autoBuyTip:"到货后自动帮您下单，您仅需手动支付，完成购买",dialog:{show:!1},sku:"",showNoticeDialog:!1,showAutoBuy:!1,noticeDialogTitle:""},onLoad:function(e){var a=this;return t(f.mark(function t(){var n,s,r,d,u;return f.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.sku,s=void 0===n?"":n,r=e.itemType,a.setData({sku:s}),a.setDialogInfo(2),t.prev=3,t.next=6,(0,c.get_trade_config)();case 6:d=t.sent,l.changeData.grayList=d.body.wmConfig.data,t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),l.changeData.grayList=[];case 13:u=[i.supportAutoBuy(s),i.getPPMS(r,h)],Promise.all(u).then(function(e){var t=e.every(function(e){return!0===e});a.setData({showAutoBuy:t})}),o.queryPinStatus(80015).then(function(e){var t="",i="",o=!1;if(0==e.errcode){switch(e.state){case 1:case 2:case 4:t="您登录的账号尚未完善，完善资料后即可订阅到货通知",i="完善资料",o=!0;break;case 3:1==e.defaultFlag&&(t="您登录的账号尚未完善，切换至已完善的账号即可订阅到货通知",i="切换帐号",o=!0)}o&&a.setData({dialog:{show:!0,hideIcon:!0,msg:"",mediumMsg:t,smallMsg:"",confirmBtnTxt:i,onConfirm:function(){a.$goto("/pages/h5/index",{url:e.url})}}})}});case 16:case"end":return t.stop()}},t,a,[[3,10]])}))()},onShow:function(){d.default.addPtagExposure(u.PTAG.EXPOSURE_PAGE)},setDialogInfo:function(e){var t="";2==e?t=h?"商品更新通知":"预约到货通知":1==e&&(t="新订单通知"),this.setData({noticeDialogTitle:t})},toggleAutoBuy:function(){var e=!this.data.autoBuy,t=e?"普通发票（纸质）个人明细图书/第三方商家商品：不开发票；配送方式及运费以实际下单为准；若预定商品成为抢购商品，系统将不提供自动下单服务；目前代下单价格仅以京东商城网页端为准。":"到货后自动帮您下单，您仅需手动支付，完成购买";e?this.setDialogInfo(1):this.setDialogInfo(2),this.setData({autoBuy:e,autoBuyTip:t})},autoBuyClick:function(){var e=this;this.data.validate&&this.data.autoBuy&&(wx.showLoading({title:"设置中...",mask:!0}),i.subscribeAutoBuy({sku:this.data.sku,src:"item",validTime:this.data.selectedValidateKey,isDefAddr:Number(this.data.receiveInfo.isAddressDefault||0),orderAddrId:this.data.receiveInfo.id||0,phone:this.data.receiveInfo.receicerPhoneNo,payWay:this.data.receiveInfo.payway||4,orderAddr:this.data.receiveInfo.area.replace(/-/g,"_"),orderAddrName:this.data.receiveInfo.address,receiver:this.data.receiveInfo.receiver,addrType:this.data.receiveInfo.addressType||2}).then(function(t){e.setNotice(t,1)}).catch(this.errorHander))},noticeMeClick:function(){var e=this;d.default.addPtag(u.PTAG.CLICK_BTN_NOTICEME),wx.showLoading({title:"设置中...",mask:!0}),i.subscribeItem(this.data.sku).then(function(t){e.setNotice(t,2)}).catch(this.errorHander)},setNotice:function(e,t){var a=this;wx.hideLoading();var i=1==t?"自动下单设置成功":"设置到货提醒",o=1==t?"下单后提醒我":"立即设置",n="";n=1==t?'点击下方"下单后提醒我"设置提醒，我们可在自动下单成功后通过小程序服务通知提醒您':"设置完成后，"+(h?"京喜":"京东购物")+"小程序将通过服务通知提醒您，请保持服务通知为打开状态";var s=Object.assign({},m,{titleMsg:i,smallMsg:n,confirmBtnTxt:o,onConfirm:function(){1!=t&&d.default.addPtag(u.PTAG.CLICK_DIALOG_BTN_SET_NOTICE),a.requestAuth()}});this.setData({templateId:e,dialog:s},function(){d.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_SET_NOTICE)})},errorHander:function(e){wx.hideLoading();var t="设置提醒失败，请稍后重试";2==e?t="您今天设置提醒的次数过多，请明天再来":95==e&&(t="当前商品暂不支持自动下单"),d.default.addPtagExposure(u.PTAG.EXPOSURE_TOAST_SET_NOTICE_FAIL),s.show({icon:"none",content:t})},requestAuth:function(){var e=this,t=wx.canIUse("requestSubscribeMessage"),a=[this.data.templateId];if(t){var i="开启通知，可收到"+this.data.noticeDialogTitle;n.delayShow({tplCount:a.length,title:i},800);var o=Date.now();wx.requestSubscribeMessage({tmplIds:a,success:function(t){n.hide();var a=t[e.data.templateId],i=Date.now()-o<=800;"accept"===a?(i||d.default.addPtag(u.PTAG.CLICK_WXAUTH_ALLOW),s.show({icon:s.ICON.SUCCESS,content:"设置提醒成功"}),d.default.addPtagExposure(u.PTAG.EXPOSURE_TOAST_SET_NOTICE_SUCCESS),e.$setTimeout(function(){wx.navigateBack({delta:1})},700)):i?e.setData({showNoticeDialog:!0},function(){d.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_GUIDE_SET)}):(d.default.addPtag(u.PTAG.CLICK_WXAUTH_CANCEL),e.setData({dialog:Object.assign({},E,{onConfirm:function(){d.default.addPtag(u.PTAG.CLICK_DIALOG_SET_NOTICE_AGAIN),e.requestAuth()}})},function(){d.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_SET_NOTICE_FAIL)}))},fail:function(t){n.hide(),e.setData({showNoticeDialog:!0},function(){d.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_GUIDE_SET)}),d.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_SET_NOTICE_FAIL)}})}else this.setData({dialog:g},function(){d.default.addPtagExposure(u.PTAG.EXPOSURE_DIALOG_LOW_VERSION)})},onDialogConfirm:function(){this.setData({"dialog.show":!1}),this.data.dialog.onConfirm&&this.data.dialog.onConfirm()},onDialogCancel:function(){this.setData({"dialog.show":!1}),this.data.dialog.onCancel&&this.data.dialog.onCancel()},onFormchange:function(e){var t=e.detail,a=t.receiver,i=t.receicerPhoneNo,o=t.address,n=/^(0|86|17951)?(13[0-9]|15[012356789]|17[3678]|18[0-9]|14[57])[0-9]{8}$/.test(i);this.setData({receiveInfo:e.detail||{},validate:Boolean(a&&i&&n&&o)})},onSelectedvalidatekeyChange:function(e){this.setData({selectedValidateKey:e.detail})},onCloseMod:function(){this.setData({showNoticeDialog:!1})}});
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/arriveNotice/index.js'});require("pages/item_v2/subPackages/pages/arriveNotice/index.js");$gwx24_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_8 || [];
function gz$gwx24_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'xlist shop_wrapper'])
Z([3,'fixed'])
Z([3,'header_content'])
Z([[7],[3,'currentSelect']])
Z([1,true])
Z([[7],[3,'priceObj']])
Z([1,false])
Z([3,'address_picker'])
Z([[7],[3,'activePicker']])
Z([3,'pickerDidChange'])
Z([3,'address_picker_main_content'])
Z([[6],[[7],[3,'areaData']],[3,'provinces']])
Z([[6],[[7],[3,'item']],[3,'addressId']])
Z([[2,'&&'],[[6],[[7],[3,'areaData']],[3,'provinces']],[[2,'=='],[[7],[3,'activeLevel']],[1,'0']]])
Z([[6],[[7],[3,'areaData']],[3,'cities']])
Z(z[12])
Z([[2,'&&'],[[6],[[7],[3,'areaData']],[3,'cities']],[[2,'=='],[[7],[3,'activeLevel']],[1,'1']]])
Z([[6],[[7],[3,'areaData']],[3,'districts']])
Z(z[12])
Z([[2,'&&'],[[6],[[7],[3,'areaData']],[3,'districts']],[[2,'=='],[[7],[3,'activeLevel']],[1,'2']]])
Z(z[8])
Z([[7],[3,'isError']])
Z([[6],[[7],[3,'locShops']],[3,'length']])
Z([[7],[3,'locShops']])
Z([3,'choseShop'])
Z([3,'xlist_group jsScrolling'])
Z([[6],[[7],[3,'item']],[3,'fullAddress']])
Z([[6],[[7],[3,'item']],[3,'storeBusinessTime']])
Z([[6],[[7],[3,'item']],[3,'coordinate']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'index']])
Z(z[22])
Z([[7],[3,'locationid']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'phone']])
Z([[6],[[7],[3,'shopPrices']],[[6],[[7],[3,'item']],[3,'id']]])
Z(z[30])
Z([a,[3,'xlist_item flex_row no_border title '],[[2,'?:'],[[7],[3,'locAddCartDirect']],[1,'no_padding'],[1,'']]])
Z([[2,'!'],[[7],[3,'locAddCartDirect']]])
Z(z[35])
Z([[7],[3,'locAddCartDirect']])
Z([[2,'==='],[[6],[[7],[3,'locShops']],[3,'length']],[1,0]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_8=true;
var x=['./pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_8_1()
var oTD=e_[x[0]].i
var xUD=_n('view')
_rz(z,xUD,'class',0,e,s,gg)
var fWD=_n('view')
_rz(z,fWD,'class',1,e,s,gg)
var cXD=_n('view')
_rz(z,cXD,'class',2,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,3,e,s,gg)){hYD.wxVkey=1
}
var oZD=_mz(z,'Item-price',['extraPriceFlag',4,'info',1,'showGuide',2],[],e,s,gg)
_(cXD,oZD)
hYD.wxXCkey=1
_(fWD,cXD)
var c1D=_n('view')
_rz(z,c1D,'class',7,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,8,e,s,gg)){o2D.wxVkey=1
var a4D=_mz(z,'view',['bind:tap',9,'class',1],[],e,s,gg)
var t5D=_v()
_(a4D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_v()
_(x9D,fAE)
if(_oz(z,13,o8D,b7D,gg)){fAE.wxVkey=1
}
fAE.wxXCkey=1
return x9D
}
t5D.wxXCkey=2
_2z(z,11,e6D,e,s,gg,t5D,'item','index','{{ item.addressId }}')
var cBE=_v()
_(a4D,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_v()
_(oFE,aHE)
if(_oz(z,16,cEE,oDE,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
return oFE
}
cBE.wxXCkey=2
_2z(z,14,hCE,e,s,gg,cBE,'item','index','{{ item.addressId }}')
var tIE=_v()
_(a4D,tIE)
var eJE=function(oLE,bKE,xME,gg){
var fOE=_v()
_(xME,fOE)
if(_oz(z,19,oLE,bKE,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return xME
}
tIE.wxXCkey=2
_2z(z,17,eJE,e,s,gg,tIE,'item','index','{{ item.addressId }}')
_(o2D,a4D)
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,20,e,s,gg)){l3D.wxVkey=1
}
o2D.wxXCkey=1
l3D.wxXCkey=1
_(fWD,c1D)
_(xUD,fWD)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,21,e,s,gg)){oVD.wxVkey=1
}
else{oVD.wxVkey=2
var cPE=_v()
_(oVD,cPE)
if(_oz(z,22,e,s,gg)){cPE.wxVkey=1
var oRE=_v()
_(cPE,oRE)
var cSE=function(lUE,oTE,aVE,gg){
var eXE=_mz(z,'view',['bindtap',24,'class',1,'data-addr',2,'data-businesstime',3,'data-coordinate',4,'data-id',5,'data-index',6,'data-len',7,'data-locationid',8,'data-name',9,'data-phone',10,'data-price',11,'key',12],[],lUE,oTE,gg)
var oZE=_n('view')
_rz(z,oZE,'class',37,lUE,oTE,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,38,lUE,oTE,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,39,lUE,oTE,gg)){o2E.wxVkey=1
}
x1E.wxXCkey=1
o2E.wxXCkey=1
_(eXE,oZE)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,40,lUE,oTE,gg)){bYE.wxVkey=1
}
bYE.wxXCkey=1
_(aVE,eXE)
return aVE
}
oRE.wxXCkey=2
_2z(z,23,cSE,e,s,gg,oRE,'item','index','')
}
var hQE=_v()
_(oVD,hQE)
if(_oz(z,41,e,s,gg)){hQE.wxVkey=1
}
cPE.wxXCkey=1
hQE.wxXCkey=1
}
oVD.wxXCkey=1
_(r,xUD)
var f3E=_n('privacy-popup')
_(r,f3E)
_ai(oTD,x[1],e_,x[0],148,2)
var c4E=_v()
_(r,c4E)
var h5E=_oz(z,43,e,s,gg)
var o6E=_gd(x[0],h5E,e_,d_)
if(o6E){
var c7E=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
c4E.wxXCkey=3
o6E(c7E,c7E,c4E,gg)
gg.f=cur_globalf
}
else _w(h5E,x[0],149,14)
oTD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml'] = [$gwx24_XC_8, './pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml'] = $gwx24_XC_8( './pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/chooseShop/chooseShop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/chooseShop/chooseShop.js";define("pages/item_v2/subPackages/pages/chooseShop/chooseShop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/chooseShop/chooseShop.js'});require("pages/item_v2/subPackages/pages/chooseShop/chooseShop.js");$gwx24_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_9 || [];
function gz$gwx24_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper item_gift'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'name']],[1,'PLUS赠品']],[[6],[[7],[3,'options']],[3,'hasGift']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'name']],[1,'PLUS赠品']],[[2,'!'],[[6],[[7],[3,'options']],[3,'isPlus']]]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_9=true;
var x=['./pages/item_v2/subPackages/pages/gift/gift.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_9_1()
var l9E=e_[x[0]].i
var a0E=_n('view')
_rz(z,a0E,'class',0,e,s,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,1,e,s,gg)){tAF.wxVkey=1
}
var eBF=_v()
_(a0E,eBF)
if(_oz(z,2,e,s,gg)){eBF.wxVkey=1
}
tAF.wxXCkey=1
eBF.wxXCkey=1
_(r,a0E)
_ai(l9E,x[1],e_,x[0],27,2)
var bCF=_v()
_(r,bCF)
var oDF=_oz(z,4,e,s,gg)
var xEF=_gd(x[0],oDF,e_,d_)
if(xEF){
var oFF=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
bCF.wxXCkey=3
xEF(oFF,oFF,bCF,gg)
gg.f=cur_globalf
}
else _w(oDF,x[0],28,14)
l9E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/gift/gift.wxml'] = [$gwx24_XC_9, './pages/item_v2/subPackages/pages/gift/gift.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/gift/gift.wxml'] = $gwx24_XC_9( './pages/item_v2/subPackages/pages/gift/gift.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/gift/gift";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/gift/gift.js";define("pages/item_v2/subPackages/pages/gift/gift.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/gift/gift.js'});require("pages/item_v2/subPackages/pages/gift/gift.js");$gwx24_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_10 || [];
function gz$gwx24_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'flag']])
Z([[7],[3,'goods']])
Z([[7],[3,'pageKey']])
Z([[7],[3,'poolList']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_10=true;
var x=['./pages/item_v2/subPackages/pages/giftPool/giftPool.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_10_1()
var cHF=_mz(z,'gift-pool',['flag',0,'goods',1,'pageKey',1,'poolList',2],[],e,s,gg)
_(r,cHF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/giftPool/giftPool.wxml'] = [$gwx24_XC_10, './pages/item_v2/subPackages/pages/giftPool/giftPool.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/giftPool/giftPool.wxml'] = $gwx24_XC_10( './pages/item_v2/subPackages/pages/giftPool/giftPool.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/giftPool/giftPool";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/giftPool/giftPool.js";define("pages/item_v2/subPackages/pages/giftPool/giftPool.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/giftPool/giftPool.js'});require("pages/item_v2/subPackages/pages/giftPool/giftPool.js");$gwx24_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_11 || [];
function gz$gwx24_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'vsc']])
Z([3,'*this'])
Z([[6],[[7],[3,'item']],[3,'name']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_11=true;
var x=['./pages/item_v2/subPackages/pages/ldp/ldp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_11_1()
var oJF=_v()
_(r,oJF)
var cKF=function(lMF,oLF,aNF,gg){
var ePF=_v()
_(aNF,ePF)
if(_oz(z,2,lMF,oLF,gg)){ePF.wxVkey=1
}
ePF.wxXCkey=1
return aNF
}
oJF.wxXCkey=2
_2z(z,0,cKF,e,s,gg,oJF,'item','index','*this')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/ldp/ldp.wxml'] = [$gwx24_XC_11, './pages/item_v2/subPackages/pages/ldp/ldp.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/ldp/ldp.wxml'] = $gwx24_XC_11( './pages/item_v2/subPackages/pages/ldp/ldp.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/ldp/ldp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/ldp/ldp.js";define("pages/item_v2/subPackages/pages/ldp/ldp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/ldp/ldp.js'});require("pages/item_v2/subPackages/pages/ldp/ldp.js");$gwx24_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_12 || [];
function gz$gwx24_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pricereduce-container'])
Z([[7],[3,'showAutoBuy']])
Z([[7],[3,'autoBuy']])
Z([3,'onFormchange'])
Z([3,'onSelectedvalidatekeyChange'])
Z([3,'pricereduce'])
Z(z[1])
Z([[7],[3,'showNoticeDialog']])
Z([3,'onCloseMod'])
Z([[7],[3,'noticeDialogTitle']])
Z([[7],[3,'subsGuider']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[6],[[7],[3,'dialog']],[3,'show']])
Z([3,'onDialogCancel'])
Z([3,'onDialogConfirm'])
Z([[7],[3,'dialog']])
Z([3,'wq-dialog'])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_12=true;
var x=['./pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_12_1()
var oRF=e_[x[0]].i
var fUF=_n('view')
_rz(z,fUF,'class',0,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,1,e,s,gg)){cVF.wxVkey=1
var oXF=_mz(z,'notice-form',['autoBuy',2,'bind:formchange',1,'bind:selectedvalidatekeyChange',2,'flag',3],[],e,s,gg)
_(cVF,oXF)
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,6,e,s,gg)){hWF.wxVkey=1
}
cVF.wxXCkey=1
cVF.wxXCkey=3
hWF.wxXCkey=1
_(r,fUF)
var xSF=_v()
_(r,xSF)
if(_oz(z,7,e,s,gg)){xSF.wxVkey=1
var cYF=_mz(z,'notice-dialog',['bind:closeMod',8,'title',1],[],e,s,gg)
_(xSF,cYF)
}
var oZF=_n('subscribe-guider')
_rz(z,oZF,'props',10,e,s,gg)
_(r,oZF)
_ai(oRF,x[1],e_,x[0],40,2)
var l1F=_v()
_(r,l1F)
var a2F=_oz(z,12,e,s,gg)
var t3F=_gd(x[0],a2F,e_,d_)
if(t3F){
var e4F=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
l1F.wxXCkey=3
t3F(e4F,e4F,l1F,gg)
gg.f=cur_globalf
}
else _w(a2F,x[0],41,14)
var oTF=_v()
_(r,oTF)
if(_oz(z,13,e,s,gg)){oTF.wxVkey=1
var b5F=_mz(z,'Wq-dialog',['bind:cancel',14,'bind:confirm',1,'dialogOpt',2,'id',3,'ref',4],[],e,s,gg)
_(oTF,b5F)
}
var o6F=_n('privacy-popup')
_(r,o6F)
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
oRF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml'] = [$gwx24_XC_12, './pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml'] = $gwx24_XC_12( './pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/pricereduceNotice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/pricereduceNotice/index.js";define("pages/item_v2/subPackages/pages/pricereduceNotice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}function t(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,a){function i(o,n){try{var r=t[o](n),s=r.value}catch(e){return void a(e)}if(!r.done)return Promise.resolve(s).then(function(e){i("next",e)},function(e){i("throw",e)});e(s)}return i("next")})}}var a=require("../../../../../bases/page"),i=e(require("./model")),o=e(require("../../../itemBase/js/model/baseModel.js")),n=e(require("../../../../../common/subscribe-guider/helper")),r=e(require("../../../../../common/toast/toast")),s=e(require("../../../../../common/cookie-v2/cookie")),d=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/Ptag/report_manager_wqvue")),c=require("./constant"),u=require("../../../common/grayscale/index"),l=require("../../../common/grayscale/data"),h=require("../../../common/js/util/runtime"),f="2"==s.getCookie("wxapp_type"),g={show:!0,selfIconCls:"icon_fail",titleMsg:"无法设置提醒",smallMsg:"您的微信版本过低，无法设置小程序提醒，请注意短信提醒",confirmBtnTxt:"知道了",onCancel:null},v={show:!0,hideIcon:!0,titleMsg:"",mediumMsg:"",smallMsg:"",confirmBtnTxt:""},m={show:!0,hideIcon:!0,titleMsg:"设置提醒失败",mediumMsg:"",smallMsg:"我们将无法通过小程序服务通知提醒您，如需接收提醒，请重新设置",confirmBtnTxt:"重新设置",cancelBtnTxt:"暂不"};new a.JDPage({data:{autoBuy:!1,sku:"",originalPrice:-1,price:"",autoBuyTip:"降价后自动帮您下单，您仅需手动支付，完成购买",reduceBtnTxt:"降价",alertTxt:"",templateId:"",receiveInfo:{},validate:!1,validatePrice:!1,selectedValidateKey:"ONE_WEEK",dialog:{show:!1},hasFav:!1,showNoticeDialog:!1,showAutoBuy:!1,noticeDialogTitle:""},onLoad:function(e){var a=this;return t(h.mark(function t(){var n,r,s,d,c;return h.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.sku,r=void 0===n?"":n,s=e.itemType,a.setData({sku:r}),a.setDialogInfo(2),t.prev=3,t.next=6,(0,u.get_trade_config)();case 6:d=t.sent,l.changeData.grayList=d.body.wmConfig.data,t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),l.changeData.grayList=[];case 13:c=[i.supportAutoBuy(r),i.getPPMS(s,f)],Promise.all(c).then(function(e){var t=e.every(function(e){return!0===e});a.setData({showAutoBuy:t})}),o.queryPinStatus(80015).then(function(e){var t="",i="",o=!1;if(0==e.errcode){switch(e.state){case 1:case 2:case 4:t="您登录的账号尚未完善，完善资料后即可订阅降价通知",i="完善资料",o=!0;break;case 3:1==e.defaultFlag&&(t="您登录的账号尚未完善，切换至已完善的账号即可订阅降价通知",i="切换帐号",o=!0)}o&&a.setData({dialog:{show:!0,hideIcon:!0,msg:"",mediumMsg:t,smallMsg:"",confirmBtnTxt:i,onConfirm:function(){wx.navigateTo({url:"/pages/h5/index?url="+e.url})}}})}}),i.getItemPrice(r).then(function(e){e&&e.p&&e.p>0&&a.setData({originalPrice:e.p,reduceBtnTxt:"低于¥"+e.p,validatePrice:!0})});case 17:case"end":return t.stop()}},t,a,[[3,10]])}))()},onShow:function(){d.default.addPtagExposure(c.PTAG.EXPOSURE_PAGE)},setDialogInfo:function(e){var t="";2==e?t=f?"商品更新通知":"商品降价提醒":1==e&&(t="新订单通知"),this.setData({noticeDialogTitle:t})},toggleAutoBuy:function(){var e=!this.data.autoBuy,t=e?"普通发票（纸质）个人明细图书/第三方商家商品：不开发票；配送方式及运费以实际下单为准；若预定商品成为抢购商品，系统将不提供自动下单服务；目前代下单价格仅以京东商城网页端为准。":"降价后自动帮您下单，您仅需手动支付，完成购买";e?this.setDialogInfo(1):this.setDialogInfo(2),this.setData({autoBuy:e,autoBuyTip:t})},autoBuyClick:function(){var e=this;if(this.data.validate&&this.data.validatePrice&&this.data.autoBuy){wx.showLoading({title:"设置中...",mask:!0});var t=this.data.price||this.data.originalPrice||0;i.subscribeAutoBuy({sku:this.data.sku,phone:this.data.receiveInfo.receicerPhoneNo,price:Math.ceil(100*t),src:"item",payWay:this.data.receiveInfo.payway||4,orderAddr:this.data.receiveInfo.area.replace(/-/g,"_"),orderAddrName:this.data.receiveInfo.address,validTime:this.data.selectedValidateKey,receiver:this.data.receiveInfo.receiver,addrType:this.data.receiveInfo.addressType||2,isDefAddr:Number(this.data.receiveInfo.isAddressDefault||0),orderAddrId:this.data.receiveInfo.id||0}).then(function(t){e.setNotice(t,1)}).catch(this.errorHander)}},noticeMeClick:function(){var e=this;if(!this.data.validatePrice)return!1;d.default.addPtag(c.PTAG.CLICK_BTN_NOTICEME),wx.showLoading({title:"设置中...",mask:!0});var t=this.data.price||this.data.originalPrice||0;i.subscribePricereduce(this.data.sku,Math.ceil(100*t)).then(function(t){e.setNotice(t,2)}).catch(this.errorHander),!this.data.hasFav&&i.skuFav(this.data.sku).then(function(t){"success"===t&&e.setData({hasFav:!0})})},setNotice:function(e,t){var a=this;wx.hideLoading();var i=1==t?"自动下单设置成功":"设置降价提醒",o=1==t?"下单后提醒我":"立即设置",n="";n=1==t?'点击下方"下单后提醒我"设置提醒，我们可在自动下单成功后通过小程序服务通知提醒您':"设置完成后，"+(f?"京喜":"京东购物")+"小程序将通过服务通知提醒您，请保持服务通知为打开状态";var r=Object.assign({},v,{titleMsg:i,smallMsg:n,confirmBtnTxt:o,onConfirm:function(){1!=t&&d.default.addPtag(c.PTAG.CLICK_DIALOG_BTN_SET_NOTICE),a.requestAuth(t)}});this.setData({templateId:e,dialog:r},function(){d.default.addPtagExposure(c.PTAG.EXPOSURE_DIALOG_SET_NOTICE)})},errorHander:function(e){wx.hideLoading();var t="设置提醒失败，请稍后重试";2==e?t="您今天设置提醒的次数过多，请明天再来":95==e&&(t="当前商品暂不支持自动下单"),d.default.addPtagExposure(c.PTAG.EXPOSURE_TOAST_SET_NOTICE_FAIL),r.show({icon:"none",content:t})},requestAuth:function(e){var t=this,a=wx.canIUse("requestSubscribeMessage"),i=[this.data.templateId];if(a){var o="开启通知，可收到"+this.data.noticeDialogTitle;n.delayShow({tplCount:i.length,title:o},800);var s=Date.now();wx.requestSubscribeMessage({tmplIds:i,success:function(a){n.hide();var i=a[t.data.templateId],o=Date.now()-s<=800;"accept"===i?(o||d.default.addPtag(c.PTAG.CLICK_WXAUTH_ALLOW),r.show({icon:r.ICON.SUCCESS,content:"设置提醒成功"}),d.default.addPtagExposure(c.PTAG.EXPOSURE_TOAST_SET_NOTICE_SUCCESS),t.$setTimeout(function(){wx.navigateBack({delta:1})},700)):o?t.setData({showNoticeDialog:!0},function(){d.default.addPtagExposure(c.PTAG.EXPOSURE_DIALOG_GUIDE_SET)}):(d.default.addPtag(c.PTAG.CLICK_WXAUTH_CANCEL),t.setData({dialog:Object.assign({},m,{onConfirm:function(){d.default.addPtag(c.PTAG.CLICK_DIALOG_SET_NOTICE_AGAIN),t.requestAuth(e)}})},function(){d.default.addPtagExposure(c.PTAG.EXPOSURE_DIALOG_SET_NOTICE_FAIL)}))},fail:function(e){n.hide(),t.setData({showNoticeDialog:!0},function(){d.default.addPtagExposure(c.PTAG.EXPOSURE_DIALOG_GUIDE_SET)}),d.default.addPtagExposure(c.PTAG.EXPOSURE_DIALOG_SET_NOTICE_FAIL)}})}else this.setData({dialog:g},function(){d.default.addPtagExposure(c.PTAG.EXPOSURE_DIALOG_LOW_VERSION)})},onDialogConfirm:function(){this.setData({"dialog.show":!1}),this.data.dialog.onConfirm&&this.data.dialog.onConfirm()},onDialogCancel:function(){this.setData({"dialog.show":!1}),this.data.dialog.onCancel&&this.data.dialog.onCancel()},onInputPriceChange:function(e){var t=e.detail.value;this.setData({price:t});var a="降价",i="",o=!0,n=Number(t),r=Number(this.data.originalPrice);if(""===t&&r>0)a="低于¥"+r.toFixed(2);else if(!Number.isNaN(n)&&n>0){if(r>0)if(n<r){var s=(10*n/r).toFixed(1);1*s>9.9&&(s=9.9),i=s+"折",a="低于¥"+n.toFixed(2)}else n==r?(i="当前京东价",a="低于¥"+n.toFixed(2)):(i="需低于当前价",o=!1)}else n<=0&&""!=t&&(i="需正数"),o=!1;this.setData({reduceBtnTxt:a,alertTxt:i,validatePrice:o})},clearInputPrice:function(){var e=Number(this.data.originalPrice),t=e&&e>0?"低于¥"+e.toFixed(2):"降价";this.setData({price:"",alertTxt:"",reduceBtnTxt:t})},onFormchange:function(e){var t=e.detail,a=t.receiver,i=t.receicerPhoneNo,o=t.address,n=/^(0|86|17951)?(13[0-9]|15[012356789]|17[3678]|18[0-9]|14[57])[0-9]{8}$/.test(i);this.setData({receiveInfo:e.detail||{},validate:Boolean(a&&i&&n&&o)})},onSelectedvalidatekeyChange:function(e){this.setData({selectedValidateKey:e.detail})},onCloseMod:function(){this.setData({showNoticeDialog:!1})}});
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/pricereduceNotice/index.js'});require("pages/item_v2/subPackages/pages/pricereduceNotice/index.js");$gwx24_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_13 || [];
function gz$gwx24_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'entries']])
Z([[7],[3,'packList']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_13=true;
var x=['./pages/item_v2/subPackages/pages/suit/suit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_13_1()
var o8F=_mz(z,'suit',['entries',0,'packList',1],[],e,s,gg)
_(r,o8F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/suit/suit.wxml'] = [$gwx24_XC_13, './pages/item_v2/subPackages/pages/suit/suit.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/suit/suit.wxml'] = $gwx24_XC_13( './pages/item_v2/subPackages/pages/suit/suit.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/suit/suit";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/suit/suit.js";define("pages/item_v2/subPackages/pages/suit/suit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/suit/suit.js'});require("pages/item_v2/subPackages/pages/suit/suit.js");$gwx24_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_14 || [];
function gz$gwx24_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!='],[[7],[3,'resultStatus']],[1,0]])
Z([[7],[3,'showNoticeDialog']])
Z([3,'onCloseMod'])
Z([[7],[3,'noticeDialogTitle']])
Z([[7],[3,'subsGuider']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[6],[[7],[3,'dialog']],[3,'show']])
Z([3,'onDialogCancel'])
Z([3,'onDialogConfirm'])
Z([[7],[3,'dialog']])
Z([3,'wq-dialog'])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_14=true;
var x=['./pages/item_v2/subPackages/pages/yuyueResult/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_14_1()
var c0F=e_[x[0]].i
var hAG=_v()
_(r,hAG)
if(_oz(z,0,e,s,gg)){hAG.wxVkey=1
}
var oBG=_v()
_(r,oBG)
if(_oz(z,1,e,s,gg)){oBG.wxVkey=1
var oDG=_mz(z,'notice-dialog',['bind:closeMod',2,'title',1],[],e,s,gg)
_(oBG,oDG)
}
var lEG=_n('subscribe-guider')
_rz(z,lEG,'props',4,e,s,gg)
_(r,lEG)
_ai(c0F,x[1],e_,x[0],23,2)
var aFG=_v()
_(r,aFG)
var tGG=_oz(z,6,e,s,gg)
var eHG=_gd(x[0],tGG,e_,d_)
if(eHG){
var bIG=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
aFG.wxXCkey=3
eHG(bIG,bIG,aFG,gg)
gg.f=cur_globalf
}
else _w(tGG,x[0],24,14)
var cCG=_v()
_(r,cCG)
if(_oz(z,7,e,s,gg)){cCG.wxVkey=1
var oJG=_mz(z,'Wq-dialog',['bind:cancel',8,'bind:confirm',1,'dialogOpt',2,'id',3,'ref',4],[],e,s,gg)
_(cCG,oJG)
}
hAG.wxXCkey=1
oBG.wxXCkey=1
oBG.wxXCkey=3
cCG.wxXCkey=1
cCG.wxXCkey=3
c0F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/yuyueResult/index.wxml'] = [$gwx24_XC_14, './pages/item_v2/subPackages/pages/yuyueResult/index.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/yuyueResult/index.wxml'] = $gwx24_XC_14( './pages/item_v2/subPackages/pages/yuyueResult/index.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/yuyueResult/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/yuyueResult/index.js";define("pages/item_v2/subPackages/pages/yuyueResult/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/wqvue/indexv1.2"),u=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new e.WqVue(u.default);
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/yuyueResult/index.js'});require("pages/item_v2/subPackages/pages/yuyueResult/index.js");