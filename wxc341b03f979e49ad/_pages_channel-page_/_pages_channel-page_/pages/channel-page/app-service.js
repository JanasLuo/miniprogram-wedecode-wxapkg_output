var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/channel-page/channel-page.json'] = {"usingComponents":{"nav-bar":"../../components/nav-bar/index","location":"../../components/location/location","headerSearch":"../../components/header-search/header-search","drop-red-envelope-popup":"../../components/drop-red-envelope-popup/drop-red-envelope-popup","wm-sticky":"../../components/wm-sticky/index","sort":"../../components/poi-sort/poi-sort","msg-box":"../../components/msg-box/msg-box","tile-container":"../../components/tile-src/components/tile-container/index","activity-float":"../../components/activity-float/index","activity-float-entrance":"../../components/activity-float-entrance/index","new-user":"../../components/new-user/index","coupon-new-user":"../../components/new-user-discount/index","new-user-animation-pop":"../../components/new-user-animation-pop/index","mach-custom-container":"../../components/mach-container/index","banner":"../../components/tile-src/components/tile-banner/index","sub-category-small":"./components/sub-category-small/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"enablePullDownRefresh":true,"navigationBarTitleText":"超市便利 外卖到家","navigationStyle":"custom","navigationBarBackgroundColor":"#FFFFFF","backgroundTextStyle":"dark","backgroundColor":"#f5f5f5"};
		__wxAppCode__['pages/channel-page/components/sub-category-small/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/channel-page/channel-page.wxml"]=["./pages/base-template.wxml","./pages/channel-page/sub-category/sub-category-tp.wxml","./pages/index/template/index-occupied/index-occupied.wxml","./pages/index/template/index-occupied/poi-list-occupied.wxml","./pages/index/template/now-loading/now-loading.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
function gz$gwx2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_1
__WXML_GLOBAL__.ops_cached.$gwx2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sub-category-tp'])
Z([[2,'>'],[[6],[[7],[3,'subCategory']],[3,'length']],[1,1]])
Z([[7],[3,'subCategory']])
Z([[7],[3,'index']])
Z([3,'onClickSubCategory'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'code']])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'tag_icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_1
}
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/channel-page/sub-category/sub-category-tp.wxml'];d_[x[0]]={}
d_[x[0]]["sub-category-tp"]=function(e,s,r,gg){
var z=gz$gwx2_1()
var b=x[0]+':sub-category-tp'
r.wxVkey=b
gg.f=$gdc(f_["./pages/channel-page/sub-category/sub-category-tp.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['catchtap',4,'data-cate',1,'data-code',2,'data-currentsubcategory',3],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,8,cF,fE,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,2,oD,e,s,gg,xC,'item','index','{{index}}')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/sub-category/sub-category-tp.wxml'] = [$gwx2, './pages/channel-page/sub-category/sub-category-tp.wxml'];else __wxAppCode__['pages/channel-page/sub-category/sub-category-tp.wxml'] = $gwx2( './pages/channel-page/sub-category/sub-category-tp.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/channel-page/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={TILE_MODULES:{TILETAB:"tile_tab",TILELIST:"tile_list",TILENAV:"tile_nav",TILESUBCAT:"sm_type_wxapp_channel_page_sub_cat",TILESORT:"sm_type_sg_home_sort",TILENEWUSER:"sm_type_sg_home_new_user",TILEACTFLOAT:"sm_type_wxapp_channel_page_act_float",TILEPOICARDMACH:"sm_type_wxapp_sg_poi_card_mach",TILEBANNER:"sm_type_banner",TILEKINGKONGMACHNEW:"sm_type_sg_home_kingkong_mach_new"},SUB_NAV_STYLE_VALUE:{SubNavStyleVegetable:6,SubNavStyleChannelPage:10},CATEGORY_TYPE_VALUE:{VEGETABLE:"101578"}};
},{isPage:false,isComponent:false,currentFile:'pages/channel-page/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/channel-page/index-container.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../@babel/runtime/helpers/classCallCheck"),n=require("../../@babel/runtime/helpers/createClass"),o=require("../../@babel/runtime/helpers/possibleConstructorReturn"),l=require("../../@babel/runtime/helpers/getPrototypeOf"),p=require("../../@babel/runtime/helpers/inherits"),d=require("../../@babel/runtime/helpers/defineProperty"),c=e(require("../../components/tile-src/common/base-container.js")),u=require("../../constants.js"),g=require("./constants.js"),h=require("../../adapter/index.js"),_=require("../index/dataprocess.js"),f=e(require("../../api/current-limiting-utils.js")),y=e(require("../../utils/business/errorInfoReport.js")),$=require("../index/index-container-utils.js"),m=["apply_type","s_type","source_id","block_type","general_info","data","props_data"],b=["apply_type","s_type","source_id","block_type","general_info","data","props_data"];var v=h.wxAPI.navigateTo,P=require("../../api/index.js"),E=P.tileChannelPageInfo,C=P.tileChannelPageListInfo,L=P.pageListInfo,S={$useSticky:!0,$field:"tileContainer",$alias:g.TILE_MODULES,$processors:d(d(d(d(d({},g.TILE_MODULES.TILEBANNER,_.parseBannerList),g.TILE_MODULES.TILESORT,_.transFormSortData),g.TILE_MODULES.TILENEWUSER,_.transformNewUser),g.TILE_MODULES.TILESUBCAT,(function(e){var t=e.json_data,a=void 0===t?[]:t,r=getCurrentPages()[getCurrentPages().length-1]||{},i=a.find((function(e){return e&&e.selected}))||a[0]||{};return r.secondCategoryType=i.code,{category_info:a||[]}})),g.TILE_MODULES.TILEPOICARDMACH,_.transformPoiListMach),$state:{pageIndex:0},$data:{$loading:!0,$listLoading:!0,$listError:!1,$listErrorText:[],$listErrorConfirm:"",pageListInfo:{poi_has_next_page:!1},cardList:{},subNavInfo:{}}},M=["background","navigation","header","banner","tab","list","footer","toolbar","float","alert"],x=function(e){function d(e){return s(this,d),t=this,r=[S,e],a=l(a=d),o(t,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(a,r||[],l(t).constructor):a.apply(t,r));var t,a,r}var c,P,x,k;return p(d,e),n(d,[{key:"init",value:(k=i(r().mark((function e(){var t,a,i,s,n,o,l,p,d,c=this,g=arguments;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=g.length>0&&void 0!==g[0]&&g[0],e.prev=1,this.$page.channelPageMetricsHandler=this.$page.startMetricsPoint("channelPage_load"),h.globalData.newChannelPagePreRequest?(a=h.globalData.newChannelPagePreRequest,h.globalData.newChannelPagePreRequest=null):a=E({params:JSON.stringify(this.getIndexParams())}),i=this.getListParams(),s={},n=this.$page.extra?JSON.parse(this.$page.extra):{},o="homePageNearby"===n.ENTRANCE_SOURCE,l=!0,this.$page.isHomeFollowApp=l,this.$data.isHomeFollowApp=l,this.$data.isHomePageNearby=o,this.$page.isHomeFollowApp?(!t&&this.$setData({cardList:{random:Math.random()},subNavInfo:{}}),s=L(i)):s=C({params:JSON.stringify(i)}),this.$data.$listLoading=!0,e.next=16,a;case 16:return p=e.sent,y.default.raptorSetMetric("SGChannelPageTilePageInfoAPIRequestSuccess",1),this.$page.channelPageMetricsHandler&&this.$page.channelPageMetricsHandler.add(),this.$page.ChannelSpeedMetricsHandler=this.$page.startMetricsPoint("page_speed_mach_A"),this.$page.ChannelSpeedMetricsHandler&&this.$page.ChannelSpeedMetricsHandler.add({step:"page_after_request"}),d=this.handleTileData(p),this.$page.ChannelSpeedMetricsHandler&&this.$page.ChannelSpeedMetricsHandler.add({step:"page_before_set_data"}),e.abrupt("return",{moduleData:d,callback:function(){d&&y.default.raptorSetMetric("SGChannelPageTilePageInfoRenderedSuccess",1),c.$page.ChannelSpeedMetricsHandler&&c.$page.ChannelSpeedMetricsHandler.add({step:"page_after_set_data"}),c.$data.$listError=!1,c.$page.isHomeFollowApp?c.renderListFollowApp(s):c.listRequest(s,i),c.$page.pageMetricsHandler&&(c.$page.pageMetricsHandler.add({step:4}),c.$page.pageMetricsHandler.end()),c.$page.channelPageMetricsHandler&&c.$page.channelPageMetricsHandler.add().end(),h.Metrics.metrics.appFmp()}});case 26:return e.prev=26,e.t0=e.catch(1),this.$setData({$loading:!1,showEmptyPage:!0}),2===e.t0.code?this.$page.afterRedirectError({img:"no-poi",textOK:"设置地址",message:"附近暂无商家, 请确认您的地址~",ok:function(){v({url:"/pages/loc-select/loc-select"})}}):this.$page.afterRedirectError({img:"no-net",textOK:"重新加载",message:(0,f.default)(e.t0.code,"您的手机网络好像不太流畅哦~"),ok:function(){c.$page.reloadInitData()}}),h.eventBus.fire(u.EVENT.INDEX_ERROR),e.abrupt("return",null);case 32:case"end":return e.stop()}}),e,this,[[1,26]])}))),function(){return k.apply(this,arguments)})},{key:"listRequest",value:(x=i(r().mark((function e(t,a){var i,s,n,o,l,p=this;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,this.$data.$listError&&(this.$setData({$listError:!1,$listErrorText:[],$listErrorConfirm:"",$listLoading:!0}),this.listErrorType=""),a=a||this.getListParams(),this.$page.firstPoilistMetricsHandler=this.$page.startMetricsPoint("first_poi_list"),e.next=6,t||C({params:JSON.stringify(this.getListParams())});case 6:if(i=e.sent,this.$page.firstPoilistMetricsHandler&&this.$page.firstPoilistMetricsHandler.add({step:1}),y.default.raptorSetMetric("SGChannelPageTilePageListAPIRequestSuccess",1),this.$page.ChannelSpeedMetricsHandler&&this.$page.ChannelSpeedMetricsHandler.add({step:"list_after_request"}),(s=this.handleOtherTileData(i)).module_list.find((function(e){return"list"===e.block_type&&e.data.json_data&&e.data.json_data.poi_list&&e.data.json_data.poi_list.length}))){e.next=15;break}return this.listError(!0),e.abrupt("return");case 15:this.$data.$listLoading=!1,n=0===a.page_index,o=null,n&&(o=s.module_list.slice(0,5)),l=this,this.$page.ChannelSpeedMetricsHandler&&this.$page.ChannelSpeedMetricsHandler.add({step:"list_before_set_data"}),this.$renderOtherData({data:n?o:s.module_list,callback:function(){s.module_list&&s.module_list.length>0&&y.default.raptorSetMetric("SGChannelPageTilePageListRenderedSuccess",1),p.$page.ChannelSpeedMetricsHandler&&p.$page.ChannelSpeedMetricsHandler.add({step:"list_after_set_data"}),p.$page.setCategroyFixHeight(),p.$page.firstPoilistMetricsHandler&&p.$page.firstPoilistMetricsHandler.add({step:2}).end()},renderCallBack:function(){n&&l.$page.lastFirstPagePoiList&&l.$page.lastFirstPagePoiList.poi_list&&l.$page.lastFirstPagePoiList.poi_list.length&&setTimeout((function(){l.$page.renderLastFirstPageList()}),100)}}),e.next=27;break;case 24:e.prev=24,e.t0=e.catch(0),this.listError();case 27:case"end":return e.stop()}}),e,this,[[0,24]])}))),function(e,t){return x.apply(this,arguments)})},{key:"renderListFollowApp",value:(P=i(r().mark((function e(t){var a,i,s,n,o,l,p,d,c,u,h,f,$,m,b,v,P=this;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,this.$data.$listError&&(this.$setData({$listError:!1,$listErrorText:[],$listErrorConfirm:"",$listLoading:!0}),this.listErrorType=""),e.next=4,t||L(this.getListParams());case 4:if(a=e.sent,y.default.raptorSetMetric("SGChannelPageTilePageListAPIRequestSuccess",1),i=a.judas_field,s=a.card_info_list,n=a.api_extra,o=a.poi_has_next_page,l=a.sub_navi_info,p=void 0===l?{}:l,d=a.api_response_extra_info,c=void 0===d?{}:d,u=(p||{}).category_info,h=void 0===u?[]:u,(f={json_data:{poi_list:s||[],judas_field:i,api_extra:n}}).json_data.poi_list=s,($=(0,_.transformPoiListMach)(f)).poiList&&$.poiList.length){e.next=14;break}return this.listError(!0),e.abrupt("return");case 14:this.judas_field=i,m=this&&this.$page||getCurrentPages()[getCurrentPages().length-1]||{},p.sub_navi_style!==g.SUB_NAV_STYLE_VALUE.SubNavStyleVegetable&&h&&h.length&&(b=h.findIndex((function(e){return e&&e.selected})),v=b>=0?b:0,m.secondCategoryType=h[v].code,v!==m.data.currentSubCategory&&m.setData({currentSubCategory:v}),h.forEach((function(e,t){P.$page.lxChannelSubCategoryView(e,t)}))),this.$setData({stid:c.api_stids,cardList:$,$listLoading:!1,pageListInfo:{poi_has_next_page:o},templateCode:(h.find((function(e){return e.code===m.secondCategoryType}))||{}).template_code,subNavInfo:p}),y.default.raptorSetMetric("SGChannelPageTilePageListRenderedSuccess",1),this.$page.setCategroyFixHeight(),e.next=25;break;case 22:e.prev=22,e.t0=e.catch(0),this.listError();case 25:case"end":return e.stop()}}),e,this,[[0,22]])}))),function(e){return P.apply(this,arguments)})},{key:"listError",value:function(e){var t=[],a="";e?this.$page.isHomeFollowApp?(t=["当前定位下无商家，请切换地址试试"],a="重新加载",this.listErrorType="reload"):(t=["附近还没有商家入驻美团闪购","敬请期待"],a=""):(t=["您的手机网络好像不太流畅哦~"],a="重新加载",this.listErrorType="reload"),this.$setData({$listError:!0,$listErrorText:t,$listErrorConfirm:a,$listLoading:!1,pageListInfo:{poi_has_next_page:!1},cardList:{poiList:[]}}),this.$page.firstPoilistMetricsHandler&&this.$page.firstPoilistMetricsHandler.add({step:"err_end"}).end()}},{key:"handleTileData",value:function(e){var r=this,i=e.blocks,s=void 0===i?{}:i,n=e.api_response_extra_info,o=void 0===n?{}:n,l=e.page_config,p=[];return M.forEach((function(e){if(s[e]&&s[e]!=={})if(Array.isArray(s[e])&&s[e].length>0)s[e].forEach((function(t){t.block_type=e,p.push(t)}));else{var t=a({},s[e]);t.block_type=e,p.push(t)}})),{module_list:p.map((function(e){var i=e.apply_type,s=e.s_type,n=e.source_id,p=e.block_type,d=e.general_info,c=void 0===d?{}:d,u=e.data,g=void 0===u?{}:u,h=e.props_data,_=t(e,m);g.props_data=a({},h);var f=g.json_data,y=void 0===f?{}:f,b=(0,$.addMachHomepageCommonCustomData)(y,r.getListParams(),o),v=(0,$.addMachHomepageModuleCustomData)(b,n||g.template_id,{page_config:l,props_data:h});return g.json_data=v,a({render_type:3===Number(i)?"mach":"mp",module_id:s,template_id:n||g.template_id,layout_type:c.is_sticky?"sticky":"normal",view_type:"background"!==p?"block":"background",block_type:p,data:g},_)})),view_type:"page"}}},{key:"handleOtherTileData",value:function(e){var r=e.blocks,i=void 0===r?{}:r,s=[];M.forEach((function(e){if(i[e]&&i[e]!=={})if(Array.isArray(i[e])&&i[e].length>0)i[e].forEach((function(t){t.block_type=e,s.push(t)}));else{var t=a({},i[e]);t.block_type=e,s.push(t)}}));var n=s.map((function(e){var r=e.apply_type,i=e.s_type,s=e.source_id,n=e.block_type,o=e.general_info,l=void 0===o?{}:o,p=e.data,d=void 0===p?{}:p,c=e.props_data,u=t(e,b);return d.props_data=a({},c),a({render_type:3===Number(r)?"mach":"mp",module_id:i,template_id:s||d.template_id,layout_type:l.is_sticky?"sticky":"normal",view_type:"background"!==n?"block":"background",block_type:n,data:d},u)})),o=n.find((function(e){return"list"===e.block_type}));if(o){var l=(o||{}).data,p=void 0===l?{}:l,d=p.json_data||{},c=d.poi_has_next_page,u=d.judas_field,g=d.poi_list,h=void 0===g?[]:g;p.json_data&&p.json_data.poi_list&&(p.json_data.poi_list=h.slice(0,5)),this.$page.lastFirstPagePoiList=a(a({},p.json_data),{},{poi_list:h.slice(5)}),this.judas_field=u,this.$setData({pageListInfo:{poi_has_next_page:c}})}return{module_list:n}}},{key:"getIndexParams",value:function(){return{sort_type:this.$page.sortType,category_type:this.$page.data.categoryType||this.$page.categoryType,second_category_type:this.$page.secondCategoryType,search_category_type:this.$page.search_category_type,g_source:this.$page.gSource}}},{key:"getListParams",value:function(){return{page_index:this.$page.pageIndex,sort_type:this.$page.sortType,page_size:10,category_type:this.$page.data.categoryType||this.$page.categoryType,second_category_type:this.$page.secondCategoryType,g_source:this.$page.gSource,request_type:this.$page.requestType||"0",extra:this.$page.extra,template_code:this.$data.templateCode||"0"}}},{key:"reload",value:(c=i(r().mark((function e(t){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.$reload(t);case 2:this.$setData({$loading:!1});case 3:case"end":return e.stop()}}),e,this)}))),function(e){return c.apply(this,arguments)})},{key:"loaded",value:function(){h.eventBus.fire(u.EVENT.INDEX_LOADED)}},{key:"onMessage",value:function(e){var t=e.type,a=e.payload;switch(t){case"tabChange":this.onTabChange(a)}}}]),d}(c.default);exports.default=x;
},{isPage:false,isComponent:false,currentFile:'pages/channel-page/index-container.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/channel-page/sub-category/sub-category-require.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../api/analytics.js");module.exports=function(n){Object.assign(n.data,{currentSubCategory:0});var i=n.onReady;Object.assign(n,{onReady:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};i&&i.call(this,t);var a=this.createSelectorQuery();a.select(".sub-category-image").boundingClientRect((function(t){t&&t.length&&t[0]&&(e.suctionTopHeight=t.bottom)})).exec()},onClickSubCategory:function(e){var r=this;return a(t().mark((function a(){var n,i,o,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.currentTarget.dataset,i=n.code,o=n.currentsubcategory,c=n.cate,r.setData({currentSubCategory:o,currentCode:i}),r.secondCategoryType=i,r.lxChannelSubCategoryClick(c,o),r.requestType="2",t.next=7,r._sort(r.sortType);case 7:r.data.sortFixed&&(wx.pageScrollTo({scrollTop:0,duration:0}),r.setData({sortFixed:!1}));case 8:case"end":return t.stop()}}),a)})))()},lxChannelSubCategoryView:function(e,t){(0,r.event)({event_type:"view",val_bid:"b_y8flufhi",val_lab:this.getLxParam(e,t)})},lxChannelSubCategoryClick:function(t,a){(0,r.event)({event_type:"click",val_bid:"b_LQk7g",val_lab:e({switchover_type:2},this.getLxParam(t,a))})},getLxParam:function(e,t){return e?{stid:this.data.tileContainer.stid,cat_id:this.data.categoryType,index:t,sec_cate_id:e.code,click_status:this.data.sortFixed?1:0,template_type:e.template_code,label_type:e.icon_title?1:0,media_type:1,notice_type:e.hint_type}:{}}})};
},{isPage:false,isComponent:false,currentFile:'pages/channel-page/sub-category/sub-category-require.js'});$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([a,[3,'page-container content-wrapper fst-root '],[[2,'?:'],[[6],[[7],[3,'tileContainer']],[3,'isHomeFollowApp']],[1,'follow-app'],[1,'']],[3,' no-banner']])
Z([[7],[3,'isDataLoaded']])
Z([3,'closeGuide'])
Z([3,'showGuide'])
Z([3,'index'])
Z([1,1])
Z([3,'main,sub_meituan'])
Z([[6],[[7],[3,'tileContainer']],[3,'background']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'customTitleBar']],[3,'height']])
Z([3,'tileContainerOnLXEvent'])
Z([3,'tileContainerOnMessage'])
Z([3,'tileContainer'])
Z([[6],[[7],[3,'tileContainer']],[3,'$loading']])
Z([[6],[[7],[3,'tileContainer']],[3,'$modules']])
Z([[6],[[7],[3,'tileContainer']],[3,'$modulesData']])
Z(z[12])
Z([1,true])
Z([3,'native-top'])
Z([3,'onNavbarHeightConfirm'])
Z(z[17])
Z([3,'true'])
Z([[2,'?:'],[[7],[3,'showNavLoc']],[[7],[3,'pageTitle']],[1,'']])
Z([3,'index-nav-content'])
Z([3,'content'])
Z([3,'onClickAddress'])
Z([3,'location-view'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'showNavLoc']]],[[6],[[7],[3,'tileContainer']],[3,'$loading']]],[[6],[[7],[3,'tileContainer']],[3,'isHomePageNearby']]])
Z([3,'transparent'])
Z([3,'onGetLocation'])
Z(z[17])
Z([[7],[3,'locName']])
Z([3,'home-nav'])
Z([[7],[3,'locationInit']])
Z([3,'260rpx'])
Z([3,'dj-f2e8ac938836e20f'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$loading']]],[[2,'!'],[[6],[[7],[3,'nowLoading']],[3,'show']]]],[[2,'!'],[[6],[[7],[3,'error']],[3,'show']]]])
Z([3,'onClickSearch'])
Z(z[17])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[3,'sm_type_sg_home_navigation']])
Z([[7],[3,'searchCategoryType']])
Z([3,'p_channelpage'])
Z(z[36])
Z(z[37])
Z(z[17])
Z(z[39])
Z(z[40])
Z(z[41])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[3,'banner_list']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[3,'banner_list']],[3,'length']]])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[3,'banner_list']])
Z([3,'onLXEvent'])
Z([[7],[3,'TILEBANNER']])
Z(z[36])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'hasData']]])
Z([3,'goPreview'])
Z([3,'_moreGiftClick'])
Z([3,'_moreGoodsClick'])
Z([3,'_moreGoodsView'])
Z([3,'_newUserBuyClick'])
Z([3,'onNewUserRegionCouponClick'])
Z([3,'_newUserCouponView'])
Z([3,'_newUserGoodsClick'])
Z([3,'_newUserGoodsView'])
Z([3,'_newUserModuleClick'])
Z([3,'_newUserView'])
Z([[7],[3,'category_code']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']])
Z([[7],[3,'second_category_type']])
Z([[7],[3,'TILENEWUSER']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']],[3,'primary_filter_condlist']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']],[3,'primary_filter_condlist']],[3,'length']]])
Z([3,'onClickKingkongCategory'])
Z([3,'kingkong-scroll'])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']])
Z([[7],[3,'TILEKINGKONGMACHNEW']])
Z(z[73])
Z([3,'margin-top: 16rpx;'])
Z([3,'supermarket-home-scroll-kingkong-wxapp'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$listError']]],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$listLoading']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[3,'sortInfo']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[3,'sortInfo']],[3,'sortList']]])
Z([[7],[3,'TILESORT']])
Z([[7],[3,'sortFixed']])
Z([3,'channel-page-sticky'])
Z([[7],[3,'navbarHeight']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'headerHeight',[[2,'?:'],[[7],[3,'sortFixed']],[1,0],[[7],[3,'headerHeight']]]],[[8],'categoryType',[[7],[3,'categoryType']]]],[[8],'getSuctionTopHeight',[[7],[3,'getSuctionTopHeight']]]],[[8],'sortFixed',[[7],[3,'sortFixed']]]],[[8],'subCategory',[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESUBCAT']]],[3,'category_info']]]],[[8],'currentSubCategory',[[7],[3,'currentSubCategory']]]])
Z([3,'sub-category-tp'])
Z(z[11])
Z([3,'onClickFixedBlank'])
Z([3,'onClickKeyWord'])
Z([3,'onClickFixedSortList'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'sortFixed']]],[1,'sort-index'],[1,'sort-fixed']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[3,'sortInfo']])
Z([[7],[3,'navbarHeightRpx']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]])
Z([[7],[3,'TILEPOICARDMACH']])
Z([3,'poi'])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]],[3,'poiList']])
Z(z[5])
Z([[2,'==='],[[6],[[7],[3,'poi']],[3,'template_id']],[1,'supermarket-poi-card']])
Z([3,'sgwx'])
Z([[6],[[7],[3,'poi']],[3,'json_data']])
Z(z[93])
Z([3,'mach_shangou-supermarket-poi-card-style'])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]],[3,'poiList']],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]],[3,'poiList']],[3,'length']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']],[3,'length']],[1,1]]])
Z(z[80])
Z(z[81])
Z(z[82])
Z([[2,'==='],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'sub_navi_style']],[1,6]])
Z([3,'onClickSubCategorySmall'])
Z([[7],[3,'categoryType']])
Z(z[80])
Z([[6],[[7],[3,'tileContainer']],[3,'stid']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'sub_navi_style']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'noBg',[[6],[[7],[3,'tileContainer']],[3,'isHomeFollowApp']]],[[8],'headerHeight',[[2,'?:'],[[7],[3,'sortFixed']],[1,0],[[7],[3,'headerHeight']]]]],[[8],'categoryType',[[7],[3,'categoryType']]]],[[8],'getSuctionTopHeight',[[7],[3,'getSuctionTopHeight']]]],[[8],'sortFixed',[[7],[3,'sortFixed']]]],[[8],'subCategory',[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']]]],[[8],'currentSubCategory',[[7],[3,'currentSubCategory']]]])
Z(z[84])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'cardList']],[3,'poiList']])
Z(z[93])
Z(z[94])
Z(z[116])
Z(z[5])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[93])
Z(z[101])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'cardList']],[3,'poiList']],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'cardList']],[3,'poiList']],[3,'length']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$loading']]],[[6],[[7],[3,'tileContainer']],[3,'$listLoading']]])
Z(z[13])
Z([[6],[[7],[3,'tileContainer']],[3,'$listError']])
Z(z[28])
Z([3,'listErrorBtnClick'])
Z([3,'no-business'])
Z(z[17])
Z([[6],[[7],[3,'tileContainer']],[3,'$listErrorText']])
Z(z[17])
Z([[6],[[7],[3,'tileContainer']],[3,'$listErrorConfirm']])
Z([[10],[[7],[3,'nowLoading']]])
Z([3,'now-loading'])
Z(z[36])
Z([[7],[3,'floatData']])
Z([3,'showToast'])
Z(z[140])
Z([[7],[3,'activityFloatLxLab']])
Z([[2,'&&'],[[7],[3,'dropEnvelopeData']],[[2,'!'],[[7],[3,'isShowDropAnimate']]]])
Z([[6],[[7],[3,'dropEnvelopeData']],[3,'backgroundColor']])
Z([3,'onDropRedEnvelopePopupHide'])
Z([3,'dropRedShow'])
Z([3,'onClickGoToUse'])
Z([[6],[[7],[3,'dropEnvelopeData']],[3,'envelopeList']])
Z([[6],[[7],[3,'dropEnvelopeData']],[3,'headerImageUrl']])
Z([[7],[3,'dropEnvelopeData']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'msgflag']],[[2,'!'],[[7],[3,'dropEnvelopeData']]]],[[2,'!'],[[7],[3,'isShowDropAnimate']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'showCountDown']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'newUserCouponList']],[3,'length']]],[[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'type']],[1,2]]])
Z([[7],[3,'isShowMsgBox']])
Z([[2,'?:'],[[7],[3,'nendLocalDelayTime']],[1,1],[1,'']])
Z([[7],[3,'msgRequestArgs']])
Z([[7],[3,'msgRes']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideNewUserModule']]],[[7],[3,'newUserCouponTip']]])
Z([[7],[3,'newUserCouponTip']])
Z([3,'newUserCouponModuleShowFloat'])
Z([3,'onClickNewUserCouponFloat'])
Z([3,'onHideNewUserModule'])
Z([[2,'*'],[[6],[[7],[3,'newUserCouponTip']],[3,'auto_close_time']],[1,1000]])
Z(z[159])
Z([3,'float-top'])
Z([[7],[3,'showNewUserAnimationPop']])
Z([3,'hideNewUserPop'])
Z([3,'newUserPopBtnClick'])
Z(z[65])
Z([[2,'||'],[[7],[3,'newUserCouponTip']],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'newUserCouponList']],[1,0]]])
Z(z[67])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'act_uuid']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'inner_url']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'float_icon']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'stid']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./pages/channel-page/channel-page.wxml','./sub-category/sub-category-tp.wxml','../base-template.wxml','../index/template/index-occupied/poi-list-occupied.wxml','../index/template/index-occupied/index-occupied.wxml','../index/template/now-loading/now-loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
var xC=e_[x[0]].i
_ai(xC,x[1],e_,x[0],1,1)
var oD=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var fE=e_[x[0]].j
var cF=e_[x[0]].i
var hG=_v()
_(oD,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var bO=_mz(z,'guide-collection',['bind:closeCbk',3,'bind:showCbk',1,'curPage',2,'mode',3,'packageType',4],[],e,s,gg)
_(hG,bO)
}
_ic(x[2],e_,x[0],e,s,oD,gg);
var oP=_mz(z,'tile-container',['background',8,'baseTop',1,'bind:lx',2,'bind:message',3,'id',4,'loading',5,'modules',6,'modulesData',7,'name',8,'useSticky',9],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'slot',18,e,s,gg)
var hU=_mz(z,'nav-bar',['bind:onNavbarHeightConfirm',19,'showBack',1,'showlightning',2,'title',3],[],e,s,gg)
var oV=_mz(z,'view',['class',23,'slot',1],[],e,s,gg)
var oX=_mz(z,'view',['catchtap',25,'class',1,'hidden',2],[],e,s,gg)
var lY=_mz(z,'location',['backgroundStyle',28,'bind:onGetLocation',1,'hideComponent',2,'locName',3,'locStyle',4,'locationInit',5,'maxWidth',6,'sceneToken',7],[],e,s,gg)
_(oX,lY)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,36,e,s,gg)){cW.wxVkey=1
var aZ=_mz(z,'headerSearch',['bind:onClickSearch',37,'isShowSearchRecommendWords',1,'searchData',2,'searchCategoryType',3,'srcPage',4],[],e,s,gg)
_(cW,aZ)
}
cW.wxXCkey=1
cW.wxXCkey=3
_(hU,oV)
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,42,e,s,gg)){cT.wxVkey=1
var t1=_mz(z,'headerSearch',['bind:onClickSearch',43,'isShowSearchRecommendWords',1,'searchData',2,'searchCategoryType',3,'srcPage',4],[],e,s,gg)
_(cT,t1)
}
cT.wxXCkey=1
cT.wxXCkey=3
_(oP,fS)
var xQ=_v()
_(oP,xQ)
if(_oz(z,48,e,s,gg)){xQ.wxVkey=1
var e2=_mz(z,'banner',['bannerList',49,'bind:lx',1,'slot',2],[],e,s,gg)
_(xQ,e2)
}
var oR=_v()
_(oP,oR)
if(_oz(z,52,e,s,gg)){oR.wxVkey=1
var b3=_v()
_(oR,b3)
if(_oz(z,53,e,s,gg)){b3.wxVkey=1
var o6=_mz(z,'new-user',['bind:goPreview',54,'bind:moreGiftClick',1,'bind:moreGoodsClick',2,'bind:moreGoodsView',3,'bind:newUserBuyClick',4,'bind:newUserCouponClick',5,'bind:newUserCouponView',6,'bind:newUserGoodsClick',7,'bind:newUserGoodsView',8,'bind:newUserModuleClick',9,'bind:newUserView',10,'categoryCode',11,'newUserRegion',12,'secondCategoryType',13,'slot',14],[],e,s,gg)
_(b3,o6)
}
var o4=_v()
_(oR,o4)
if(_oz(z,69,e,s,gg)){o4.wxVkey=1
var f7=_mz(z,'mach-custom-container',['bind:clickKingkongCategoryChange',70,'id',1,'machData',2,'moduleId',3,'slot',4,'styles',5,'templateId',6],[],e,s,gg)
_(o4,f7)
}
var x5=_v()
_(oR,x5)
if(_oz(z,77,e,s,gg)){x5.wxVkey=1
var c8=_v()
_(x5,c8)
if(_oz(z,78,e,s,gg)){c8.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'slot',79,e,s,gg)
var oBB=_mz(z,'wm-sticky',['forceDock',80,'id',1,'top',2],[],e,s,gg)
var lCB=_v()
_(oBB,lCB)
var aDB=_oz(z,84,e,s,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,83,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],1,4306)
var bGB=_mz(z,'sort',['bind:message',85,'bind:onclickblank',1,'bind:onclickkeyword',2,'bind:onclicksortlist',3,'myClass',4,'sortInfo',5,'topOffset',6],[],e,s,gg)
_(oBB,bGB)
_(cAB,oBB)
_(c8,cAB)
}
var h9=_v()
_(x5,h9)
if(_oz(z,92,e,s,gg)){h9.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'slot',93,e,s,gg)
var xIB=_v()
_(oHB,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_v()
_(hMB,cOB)
if(_oz(z,97,cLB,fKB,gg)){cOB.wxVkey=1
var oPB=_mz(z,'mach-custom-container',['biz',98,'machData',1,'moduleId',2,'templateId',3],[],cLB,fKB,gg)
_(cOB,oPB)
}
cOB.wxXCkey=1
cOB.wxXCkey=3
return hMB
}
xIB.wxXCkey=4
_2z(z,95,oJB,e,s,gg,xIB,'poi','index','index')
_(h9,oHB)
}
var o0=_v()
_(x5,o0)
if(_oz(z,102,e,s,gg)){o0.wxVkey=1
}
c8.wxXCkey=1
c8.wxXCkey=3
h9.wxXCkey=1
h9.wxXCkey=3
o0.wxXCkey=1
}
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
x5.wxXCkey=1
x5.wxXCkey=3
}
xQ.wxXCkey=1
xQ.wxXCkey=3
oR.wxXCkey=1
oR.wxXCkey=3
_(oD,oP)
var oH=_v()
_(oD,oH)
if(_oz(z,103,e,s,gg)){oH.wxVkey=1
var lQB=_mz(z,'wm-sticky',['forceDock',104,'id',1,'top',2],[],e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,107,e,s,gg)){aRB.wxVkey=1
var tSB=_mz(z,'sub-category-small',['bind:onClickSubCategorySmall',108,'categoryType',1,'isSticky',2,'stid',3,'subCategory',4,'subNavStyle',5],[],e,s,gg)
_(aRB,tSB)
}
else{aRB.wxVkey=2
var eTB=_v()
_(aRB,eTB)
var bUB=_oz(z,115,e,s,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,114,e,s,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,6320)
}
aRB.wxXCkey=1
aRB.wxXCkey=3
_(oH,lQB)
}
var cI=_v()
_(oD,cI)
if(_oz(z,116,e,s,gg)){cI.wxVkey=1
var oXB=_n('view')
_rz(z,oXB,'slot',117,e,s,gg)
var fYB=_v()
_(oXB,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_v()
_(c3B,l5B)
if(_oz(z,121,o2B,h1B,gg)){l5B.wxVkey=1
var a6B=_mz(z,'mach-custom-container',['biz',122,'machData',1,'moduleId',2,'templateId',3],[],o2B,h1B,gg)
_(l5B,a6B)
}
l5B.wxXCkey=1
l5B.wxXCkey=3
return c3B
}
fYB.wxXCkey=4
_2z(z,119,cZB,e,s,gg,fYB,'poi','index','index')
_(cI,oXB)
}
var oJ=_v()
_(oD,oJ)
if(_oz(z,126,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oD,lK)
if(_oz(z,127,e,s,gg)){lK.wxVkey=1
var t7B=e_[x[0]].j
_ic(x[3],e_,x[0],e,s,lK,gg);
t7B.pop()
}
var aL=_v()
_(oD,aL)
if(_oz(z,128,e,s,gg)){aL.wxVkey=1
var e8B=e_[x[0]].j
_ic(x[4],e_,x[0],e,s,aL,gg);
e8B.pop()
}
var tM=_v()
_(oD,tM)
if(_oz(z,129,e,s,gg)){tM.wxVkey=1
var b9B=_mz(z,'error',['bgColor',130,'bind:tabErrorBase',1,'img',2,'isInner',3,'messageList',4,'show',5,'textConfirm',6],[],e,s,gg)
_(tM,b9B)
}
_ai(cF,x[5],e_,x[0],1,8177)
var o0B=_v()
_(oD,o0B)
var xAC=_oz(z,138,e,s,gg)
var oBC=_gd(x[0],xAC,e_,d_)
if(oBC){
var fCC=_1z(z,137,e,s,gg) || {}
var cur_globalf=gg.f
o0B.wxXCkey=3
oBC(fCC,fCC,o0B,gg)
gg.f=cur_globalf
}
else _w(xAC,x[0],1,8251)
var eN=_v()
_(oD,eN)
if(_oz(z,139,e,s,gg)){eN.wxVkey=1
var cDC=_v()
_(eN,cDC)
if(_oz(z,140,e,s,gg)){cDC.wxVkey=1
var aJC=_mz(z,'activity-float',['bind:clickCallBack',141,'floatData',1,'lxLab',2],[],e,s,gg)
_(cDC,aJC)
}
var hEC=_v()
_(eN,hEC)
if(_oz(z,144,e,s,gg)){hEC.wxVkey=1
var tKC=_mz(z,'drop-red-envelope-popup',['backgroundColor',145,'bind:dropRedEnvelopePopupHide',1,'bind:dropRedShow',2,'bind:onClickGoToUse',3,'envelopeList',4,'headerImageUrl',5,'showed',6],[],e,s,gg)
_(hEC,tKC)
}
var oFC=_v()
_(eN,oFC)
if(_oz(z,152,e,s,gg)){oFC.wxVkey=1
var eLC=_mz(z,'msg-box',['hasCouponNewUserFloatBottom',153,'isshow',1,'localDelayTime',2,'msgRequestArgs',3,'msgRes',4],[],e,s,gg)
_(oFC,eLC)
}
var cGC=_v()
_(eN,cGC)
if(_oz(z,158,e,s,gg)){cGC.wxVkey=1
var bMC=_v()
_(cGC,bMC)
if(_oz(z,159,e,s,gg)){bMC.wxVkey=1
var oNC=_mz(z,'coupon-new-user',['bind:newUserCouponModuleShow',160,'bind:onClickNewUserCoupon',1,'bind:onHideModule',2,'closeCountDown',3,'newUserCouponTip',4,'posType',5],[],e,s,gg)
_(bMC,oNC)
}
bMC.wxXCkey=1
bMC.wxXCkey=3
}
var oHC=_v()
_(eN,oHC)
if(_oz(z,166,e,s,gg)){oHC.wxVkey=1
var xOC=_mz(z,'new-user-animation-pop',['bind:hideNewUserPop',167,'bind:useBtnClick',1,'categoryCode',2,'newUserCoupon',3,'secondCategoryType',4],[],e,s,gg)
_(oHC,xOC)
}
var lIC=_v()
_(eN,lIC)
if(_oz(z,172,e,s,gg)){lIC.wxVkey=1
var oPC=_mz(z,'activity-float-entrance',['activityId',173,'activityUrl',1,'imgUrl',2,'stid',3],[],e,s,gg)
_(lIC,oPC)
}
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
oFC.wxXCkey=1
oFC.wxXCkey=3
cGC.wxXCkey=1
cGC.wxXCkey=3
oHC.wxXCkey=1
oHC.wxXCkey=3
lIC.wxXCkey=1
lIC.wxXCkey=3
}
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
cF.pop()
fE.pop()
_(r,oD)
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/channel-page.wxml'] = [$gwx2_XC_0, './pages/channel-page/channel-page.wxml'];else __wxAppCode__['pages/channel-page/channel-page.wxml'] = $gwx2_XC_0( './pages/channel-page/channel-page.wxml' );
	;__wxRoute = "pages/channel-page/channel-page";__wxRouteBegin = true;__wxAppCurrentFile__="pages/channel-page/channel-page.js";define("pages/channel-page/channel-page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/defineProperty"),n=e(require("../base.js")),o=e(require("../index/log.js")),s=e(require("../index/js/new-user-log.js")),c=e(require("../index/js/new-comer.js")),l=require("../../actions/recipient.js"),u=require("../../actions/user.js"),d=require("../../actions/extradata.js"),p=require("../../adapter/index.js"),h=require("../../utils/business/newOwlErrorManager.js"),g=require("../../utils/param.js"),f=e(require("../../api/current-limiting-utils.js")),_=e(require("../../utils/rpxTranslate.js")),y=e(require("../../utils/throttle.js")),x=e(require("../../components/cart/cart-manager/index.js")),C=e(require("../index/js/homeAndChannelPageCommon.js")),L=e(require("../index/js/sort.js")),m=e(require("../index/js/page-scroll.js")),v=e(require("../index/js/tianjiang.js")),T=e(require("../../utils/business/dialog.js")),w=e(require("../../components/activity-float/cashback.js")),I=require("../../components/cart/cart-ui/js/submit.js"),D=e(require("../index/js/new-user-discount.js")),b=e(require("./sub-category/sub-category-require.js")),S=e(require("./index-container.js")),j=require("./constants.js"),k=require("../index/dataprocess.js"),P=require("../../utils/mix.js"),M=require("../../weapp-redux/index.js").connect,q=require("../../components/activity-float/index.outlet.js"),E=require("../../components/new-user-discount/index.outlet.js"),H=p.wxAPI.redirectTo,R=require("../../api/index.js"),N=R.tileChannelListInfo,A=R.pageListInfo,O=require("../../constants.js"),$=O.P_CHANNELPAGE,U=O.P_OUTER,F=O.B_OUTER,B=O.ACTION_CLICK,V=O.CODE_GOTO_LOGIN,G=O.CODE_PRELOGIN,K=O.ANTI_SPIDER_FORCE_LOGIN,z=O.ANTI_SPIDER_PRELOGIN,W=O.URL_PREFIX,Q={data:{packageType:"main",pageTitle:"超市便利",nendLocalDelayTime:!1,showOccupied:!0,dropEnvelopeData:null,searchBarShow:!1,locationInit:!1,saleInfo:null,sortInfo:null,poiList:[],hasMore:!1,showFixed:!1,sortFixed:!1,currentIndex:0,forceShowFixed:!1,nowLoading:{},floatData:null,floatLxLab:{},dropAnimateConfig:{url:"",loop:!0,type:1,scheme:""},showNavLoc:!0},isFirst:!0,cacheKeyWordOne:null,hasViewedSaleInfoProducts:{},hasViewedPoiListItems:{},sortTop:0,sortType:0,rankTraceId:"",pageIndex:0,shareData:{},hasLoadedChannelpage:!1,redirectData:{url:"",urlInvalid:!1},pageName:"channel-page",errorContent:null,exCode:null,isTop:!0,cacheScrollTop:0,canIUseTabAnchor:!0,preTabBarItem:null,searchOffsetTop:(0,_.default)(80,"px"),isLocationAuthorize:!0,gSource:"",pageDurationTime:0,navbarHeight:0,navbarHeightRpx:0,onLoad:function(e){var t=this;p.globalData.poi_time=Date.now(),this.pageMetricsHandler=this.startMetricsPoint("page_load_speed"),this.pageDurationTime=(new Date).getTime();var a=e.typeCode,i=e.typeName,r=e.search_category_type,n=e.g_source,o=e.extra;if(this.isFirst=!0,this.gSource=n,this.categoryType=a,this.search_category_type=r,this.extra=o?decodeURIComponent(decodeURIComponent(o)):"",this._hideModalLoading(),"224179"===a||"102530"===a)return this.isGoDrugPage=!0,void H({url:"".concat(W,"/sub-drug/channel-page/channel-page?").concat((0,g.setQueryString)(e||{})),isPreLoad:!0});h.owlErrorManager.append({pageComponent:"channelPage",action:"onLoad",extroInfo:{}});var s=decodeURIComponent(decodeURIComponent(i)||"超市便利");this._setTitle(s),this.setData({pageTitle:s,locationInit:!0,categoryType:a}),p.eventBus.on("user:login",(function(){t.isLoginCallback=!0}))},renderLastFirstPageList:function(){var e=j.TILE_MODULES.TILEPOICARDMACH,t=(0,k.processPoiListMach)({json_data:this.lastFirstPagePoiList},!1,(this.data.tileContainer.$modulesData[e]||{}).poiList).poiList;this.setData(r({},"tileContainer.$modulesData.".concat(e),{poiList:t}))},onShow:function(){var e=this;this.clearMidas(),this.isLoginCallback&&this.onPullDownRefresh(),this.isFirst?this.isFirst=!1:this.hasLoadedChannelpage||this.setData({locationInit:!0},(function(){e.setData({locationInit:!1})})),this.updateCartInfo(),this._lxPv(),p.globalData.channelPageCid="c_waimai_1kfrflzm",p.eventBus.fire("channelPageCidComplete"),setTimeout((function(){e._lxSearchBarView()}),100),this.orderRiskVerfy();var t=getApp();this.antiSpiderHandle(t)},antiSpiderHandle:function(e){var t=e.afterLoginAction;t===K||t===z?(e.afterLoginAction="","function"==typeof this[t]&&(this[t](),this[t]="")):"function"!=typeof this[K]&&"function"!=typeof this[z]||this.antiSpiderReset()},antiSpiderReset:function(){this[z]&&this.toast({message:"登录后可查看更多"}),this[z]="",this[K]=""},loadAllHomeData:function(){var e=this;return i(t().mark((function i(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.InitData(!0);case 2:return r=e.getStorageData(),t.next=5,e.loadDialog(a({category_type:e.data.categoryType,page_type:1},r));case 5:e.setData({msgRequestArgs:{category_type:e.data.categoryType,page_type:1}});case 6:case"end":return t.stop()}}),i)})))()},onGetLocation:function(){var e=this;return i(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.pageMetricsHandler&&e.pageMetricsHandler.add({step:1}),e.hasLoadedChannelpage){t.next=8;break}return e.hasLoadedChannelpage=!0,e.traceTagStart({src_page:U,src_block:F,tgt_page:$,action:B}),t.next=6,e.loadAllHomeData();case 6:t.next=9;break;case 8:e.onPullDownRefresh(1);case 9:case"end":return t.stop()}}),a)})))()},onReachBottom:function(){var e=this;return i(t().mark((function a(){var i,r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.isLoading&&e.data.tileContainer.pageListInfo.poi_has_next_page){t.next=2;break}return t.abrupt("return");case 2:return t.prev=2,e.requestType="4",t.next=6,e.onlyLoadPoiListData({page_index:e.pageIndex+1,sort_type:e.sortType,isReset:!1});case 6:e.pageIndex=e.pageIndex+1,t.next=15;break;case 9:t.prev=9,t.t0=t.catch(2),i=t.t0.code,r=408===i?"正在登录":(0,f.default)(Number(i),"网络异常, 请重试"),e.toast({message:r}),i===V?e[K]=function(){e.onReachBottom()}:i===G&&(e[z]=function(){e.onReachBottom()});case 15:case"end":return t.stop()}}),a,null,[[2,9]])})))()},onScrollToNearPoi:function(){wx.pageScrollTo({scrollTop:this.sortTop}),this._lxToTopTabView()},onlyLoadPoiListData:function(e){var a=this;return i(t().mark((function i(){var n,o,s,c,l,u,d,p,h,g,f,_,y,x,C,L,m,v,T,w,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.page_index,o=e.sort_type,s=e.isReset,c=e.categoryType,l=void 0===c?0:c,t.prev=1,a._showModalLoading(),u=j.TILE_MODULES.TILEPOICARDMACH,d={page_index:n,sort_type:o,page_size:10,category_type:l||a.data.categoryType,second_category_type:a.secondCategoryType,rank_trace_id:a.$tileContainer.judas_field?a.$tileContainer.judas_field.rank_trace_id:"",s_type:u,g_source:a.gSource,request_type:a.requestType||"0"},a.poilistMetricsHandler=a.startMetricsPoint("poilist_load"),n&&0!==parseInt(n,10)?d.rank_trace_id=a.$tileContainer.judas_field?a.$tileContainer.judas_field.rank_trace_id:"":a.judas_field={},p=[],h="",g=!1,f="",_=a.$tileContainer&&a.$tileContainer.$data&&a.$tileContainer.$data.subNavInfo,!a.isHomeFollowApp){t.next=30;break}return d.template_code=a.data.tileContainer.templateCode,d.is_partial_refresh=1,d.extra=a.extra,s&&delete d.rank_trace_id,t.next=19,A(d);case 19:y=t.sent,x=y.card_info_list,C=y.api_extra,L=y.sub_navi_info,m={json_data:{poi_list:x,judas_field:h,api_extra:C}},g=y.poi_has_next_page,h=y.judas_field,f=C.trace_id,p=(0,k.processPoiListMach)(m,s,a.data.tileContainer.cardList.poiList).poiList,a.judas_field=h||{},l&&(_=L),t.next=38;break;case 30:return t.next=32,N({params:JSON.stringify(d)});case 32:v=t.sent,T=v.blocks.list.data,g=(w=void 0===T?{}:T).json_data.poi_has_next_page,h=w.json_data.judas_field,f=v.ext.trace_id,p=(0,k.processPoiListMach)(v.blocks.list.data,s,a.data.tileContainer.$modulesData[u].poiList).poiList;case 38:if(a.poilistMetricsHandler&&a.poilistMetricsHandler.add(),p&&0!==p.length){t.next=41;break}throw{msg:"网络异常, 请重试"};case 41:n&&0!==parseInt(n,10)||(a.judas_field=h||{}),a.trace_id=f,a.$tileContainer.judas_field=h,I=r(r({"tileContainer.pageListInfo":{poi_has_next_page:g&&a.pageIndex+1<8}},"tileContainer.$modulesData.".concat(u),a.isHomeFollowApp?{}:{poiList:p}),"tileContainer.cardList",a.isHomeFollowApp?{poiList:p}:{}),l&&(I["tileContainer.subNavInfo"]=_),a.setData(I,(function(){a.poilistMetricsHandler&&a.poilistMetricsHandler.add().end(),l&&a.setCategroyFixHeight(),a.updateCartInfo()})),t.next=53;break;case 49:throw t.prev=49,t.t0=t.catch(1),console.error("onlyLoadPoiListData error",t.t0),t.t0;case 53:return t.prev=53,a._hideModalLoading(),t.finish(53);case 56:case"end":return t.stop()}}),i,null,[[1,49,53,56]])})))()},_sort:function(){var e=arguments,a=this;return i(t().mark((function i(){var n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:0,o=e.length>1&&void 0!==e[1]?e[1]:0,a.sortType=n,a.pageIndex=0,t.prev=4,a.clearMidas(),a.judas_field={},wx.showLoading({title:"加载中...",mask:!0}),t.next=10,a.onlyLoadPoiListData({page_index:0,sort_type:n,isReset:!0,categoryType:o});case 10:wx.hideLoading(),a.setData({poiListHasUpdate:!a.data.poiListHasUpdate,"tileContainer.$listError":!1}),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(4),a.setData(r(r(r({},"tileContainer.$modulesData.".concat(a.data.TILEPOICARDMACH),{poiList:[]}),"tileContainer.cardList",{poiList:[]}),"tileContainer.subNavInfo",{})),a.$tileContainer.listError();case 18:case"end":return t.stop()}}),i,null,[[4,14]])})))()},setCategroyFixHeight:function(){var e=this;try{wx.createSelectorQuery().select("#channel-page-sticky").boundingClientRect((function(t){var a=t||{},i=a.top,r=void 0===i?125:i,n=a.height,o=e.stickyOffsetTop;e.stickyOffsetTop=o?Math.max(o,r):r,e.setNavBarHeight(),e.subCategoryHeight=n})).exec()}catch(e){}},getSuctionTopHeight:function(e){this.suctionTopHeight=e.detail.height},onPageScroll:(0,y.default)((function(e){var t=e.scrollTop;this.onScrollHideNewUserModule(),q.triggerScroll(this.route,t),E.triggerScroll(this.route,t);var a=this.$tileContainer&&this.$tileContainer.$data&&this.$tileContainer.$data.subNavInfo.sub_navi_style===j.SUB_NAV_STYLE_VALUE.SubNavStyleVegetable?.7*(this.subCategoryHeight||96):15,i=this.stickyOffsetTop-this.data.navbarHeight+a;t>=i&&!this.data.sortFixed?this.setData({sortFixed:!0}):t<i&&this.data.sortFixed&&this.setData({sortFixed:!1});var r=(0,_.default)(72,"px");t>=r&&this.data.showNavLoc?this.setData({showNavLoc:!1}):t<r&&!this.data.showNavLoc&&this.setData({showNavLoc:!0})}),10),setNavBarHeight:function(){var e=this;this.StickyComponent=this.selectComponent("#channel-page-sticky"),this.StickyComponent&&"function"==typeof this.StickyComponent.setNewbarHeight&&wx.nextTick((function(){e.StickyComponent.setNewbarHeight()}))},onPullDownRefresh:function(e){var a=this;return i(t().mark((function i(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.error(),a.isLoading){t.next=12;break}return a.pageIndex=0,a.sortType=0,a.requestType=e?"0":"1",a.$tileContainer&&a.$tileContainer.$data&&(a.$tileContainer.$data.$listLoading=!0),e&&(a.secondCategoryType=0,a.setData({currentSubCategory:0})),t.next=9,a.InitData();case 9:a.resetSortInfo(),wx.stopPullDownRefresh(),setTimeout((function(){a.updateCartInfo()}),500);case 12:a.isLoginCallback=!1;case 13:case"end":return t.stop()}}),i)})))()},afterInitPage:function(e){var t=this,a=e.tileContainer.$modulesData;if(a[j.TILE_MODULES.TILENEWUSER]){var i=a[j.TILE_MODULES.TILENEWUSER].newUserRegion;i&&i.newUserCouponList&&i.newUserCouponList.length&&(this.countNewUserCouponTimer=null,this.countNewUserCouponTime())}var r=(a[j.TILE_MODULES.TILENAV]||{}).props_data,n=void 0===r?{}:r;this.shareData={title:n.pageShareTitle,img:n.pageShareImage};var o=(a[j.TILE_MODULES.TILESUBCAT]||{}).category_info,s=void 0===o?[]:o;if(s&&s.length){var c=s.findIndex((function(e){return e&&e.selected})),l=c>=0?c:0;this.secondCategoryType=s[l].code,l!==this.data.currentSubCategory&&this.setData({currentSubCategory:l}),s.forEach((function(e,a){t.lxChannelSubCategoryView(e,a)}))}},InitData:function(e){var a=this;return i(t().mark((function i(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e||a.clearMidas(),a.$tileContainer=a.$tileContainer||new S.default(a),t.prev=2,a.pageMetricsHandler&&a.pageMetricsHandler.add({step:2}),t.next=6,a.$tileContainer.reload(e);case 6:a.pageMetricsHandler&&a.pageMetricsHandler.add({step:3}),a.afterInitPage(a.data),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(2);case 12:return t.prev=12,a.metricsFMP({showOccupied:!1},{key:a.getFMPKey()},(function(){p.Metrics.metrics.appFmp()})),t.finish(12);case 15:case"end":return t.stop()}}),i,null,[[2,10,12,15]])})))()},getFMPKey:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t="fst";return this.isLocationAuthorize&&!e||(t="page"),this.isredirectOut&&(t="remain"),t},onClickAddress:function(){this._lxAddressClick()},onClickSearch:function(){this._lxSearchBarClick()},onClickKingkongCategory:function(e){var t=e&&e.detail.cate_id;this.secondCategoryType=0,this.setData({categoryType:t}),this.requestType="0",this._sort(0,t),wx.pageScrollTo({scrollTop:0,duration:0})},onClickSubCategorySmall:function(e){var a=this;return i(t().mark((function i(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a.secondCategoryType=e&&e.detail.code,a.requestType="2",t.next=4,a._sort();case 4:a.data.sortFixed&&wx.pageScrollTo({scrollTop:0,duration:0});case 5:case"end":return t.stop()}}),i)})))()},reloadInitData:function(){var e=this;return i(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({nowLoading:{show:!0}}),e.error(),t.next=4,e.InitData();case 4:e.setData({nowLoading:{show:!1}});case 5:case"end":return t.stop()}}),a)})))()},_showModalLoading:function(){this.loading(!0),this.isLoading=!0},_hideModalLoading:function(){this.loading(!1),wx.hideLoading(),this.isLoading=!1},onShareAppMessage:function(){return{title:this.shareData.title?this.shareData.title:"".concat(this.data.pageTitle,"，最快30分钟送达"),imageUrl:this.shareData.img?this.shareData.img:"",path:"".concat(W,"/pages/channel-page/channel-page?typeCode=").concat(this.data.categoryType,"&typeName=").concat(this.data.pageTitle,"&search_category_type=").concat(this.search_category_type,"&from=wxapp_channelpage&fromShare=true&us=16006")}},_setTitle:function(e){wx.setNavigationBarTitle({title:e})},showToast:function(e){var t=e.detail;t&&this.toast({message:t,duration:2e3})},onNavbarHeightConfirm:function(e){var t=e.detail;this.setData({navbarHeight:t.height,navbarHeightRpx:(0,_.default)(t.height,"rpx")})}};(0,p.InitPage)(P((0,n.default)(Q),M((function(e){var t=e.showModule,a=e.user.token,i=e.recipient.address,r={},n={};return Object.keys(x.default.carts).forEach((function(e){var t=x.default.carts[e],a=t.poiId,i=t.poi_id_str;r[a]=x.default.carts[e].foodCount,r[i]=x.default.carts[e].foodCount,n[i||a]=x.default.carts[e].foodCount})),{cartKeys:r,cartKeysMach:n,showModule:t,locName:i,hasLogin:!!a}}),(function(e){return{storeUser:function(t){return e((0,u.store)(t))},setRecipient:function(t){return e((0,l.set)(t))},partialRecipient:function(t){return e((0,l.partial)(t))},cleanExtra:function(t){return e((0,d.clean)(t))}}})),C.default,L.default,m.default,v.default,w.default,T.default,b.default,p.perfPage,I.submitForPage,s.default,c.default,D.default,o.default));
},{isPage:true,isComponent:true,currentFile:'pages/channel-page/channel-page.js'});require("pages/channel-page/channel-page.js");$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'subCategory']],[[2,'>'],[[6],[[7],[3,'subCategory']],[3,'length']],[1,1]]])
Z([[7],[3,'subCategory']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,12]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./pages/channel-page/components/sub-category-small/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var cRC=_v()
_(r,cRC)
if(_oz(z,0,e,s,gg)){cRC.wxVkey=1
var hSC=_v()
_(cRC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
if(_oz(z,3,oVC,cUC,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
return lWC
}
hSC.wxXCkey=2
_2z(z,1,oTC,e,s,gg,hSC,'item','index','index')
}
cRC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = [$gwx2_XC_1, './pages/channel-page/components/sub-category-small/index.wxml'];else __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = $gwx2_XC_1( './pages/channel-page/components/sub-category-small/index.wxml' );
	;__wxRoute = "pages/channel-page/components/sub-category-small/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/channel-page/components/sub-category-small/index.js";define("pages/channel-page/components/sub-category-small/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../constants.js"),a=require("../../../../api/analytics.js").event;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{bgColor:{type:String,value:"#F9F9FA"},selectedBgColor:{type:String,value:"#38C6171A"},selectedBorderColor:{type:String,value:"#38C617"},textColor:{type:String,value:"#858687"},selectedTextColor:{type:String,value:"#008801"},isSticky:{type:Boolean,value:!1,observer:function(e){e&&this.setData({needScrollIndex:this.data.selectedFilterIndex})}},subNavStyle:Number,stid:{type:String,value:""},categoryType:{type:Number},subCategory:{type:Array,observer:function(e){if(e&&!(e.length<=0)){var t=Math.ceil((e.length>12?12:e.length)/4);t!==this.data.rows&&this.setData({rows:t});var a=e.findIndex((function(e){return e&&e.selected}));a>=0&&a!==this.data.selectedFilterIndex&&this.setData({selectedFilterIndex:a>=0?a:0}),this.onLxMvEvent(e)}}}},data:{selectedFilterIndex:0,rows:2,needScrollIndex:0},methods:{onFilterTap:function(t){var i=t.currentTarget.dataset.index;if(i!==this.data.selectedFilterIndex){var r=this.data.subCategory[i];a({event_type:"click",val_bid:"b_LQk7g",val_lab:e({switchover_type:2},this.getLxParam(r,i))}),this.setData({selectedFilterIndex:i}),this.triggerEvent("onClickSubCategorySmall",{code:r.code})}},onLxMvEvent:function(t){var i=this;t.forEach((function(t,r){a({event_type:"view",val_bid:"b_y8flufhi",val_lab:e({},i.getLxParam(t,r))})}))},getLxParam:function(e,a){if(!e)return{};var i=e.icon_title?1:0,r=2;return this.data.subNavStyle===t.SUB_NAV_STYLE_VALUE.SubNavStyleVegetable&&(i=2,r=3),{stid:this.data.stid,cat_id:this.data.categoryType,index:a,sec_cate_id:e.code,click_status:this.data.isSticky?1:0,template_type:e.template_code,label_type:i,media_type:r,notice_type:e.hint_type}}}});
},{isPage:false,isComponent:true,currentFile:'pages/channel-page/components/sub-category-small/index.js'});require("pages/channel-page/components/sub-category-small/index.js");