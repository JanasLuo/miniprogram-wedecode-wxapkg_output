var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('shopping/components/collection/collection',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/deal-shelf/components/countdown/countdown',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/deal-shelf/components/promo-popup/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/deal-shelf/index',{"component":true,"usingComponents":{"countdown":"./components/countdown/countdown","promo-popup":"./components/promo-popup/index"}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/mall-poi-nav/mall-poi-nav',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item',{"component":true,"usingComponents":{"mall-sales-item-image":"../mall-sales-item-image/mall-sales-item-image","mall-sales-item-discount":"../mall-sales-item-discount/mall-sales-item-discount","mall-sales-single-item":"../mall-sales-single-item/mall-sales-single-item"}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/mall-sales/mall-sales',{"component":true,"usingComponents":{"mall-sales-item-image":"./components/mall-sales-item-image/mall-sales-item-image","mall-sales-item-discount":"./components/mall-sales-item-discount/mall-sales-item-discount","mall-sales-single-item":"./components/mall-sales-single-item/mall-sales-single-item"}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/mall-service-info/mall-service-info',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/components/shop-mall-activity/shop-mall-activity',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/index/components/component-share/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/index/components/formcover/formcover',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/index/components/mt-back/back',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('shopping/pages/poi/poi',{"usingComponents":{"mall-service-info":"./../../components/mall-service-info/mall-service-info","shop-mall-activity":"./../../components/shop-mall-activity/shop-mall-activity","mall-poi-nav":"./../../components/mall-poi-nav/mall-poi-nav","mall-sales":"./../../components/mall-sales/mall-sales","collection":"../../components/collection/collection","formcover":"../../index/components/formcover/formcover","mt-back":"../../index/components/mt-back/back","mt-share":"../../index/components/component-share/index","deal-shelf":"./../../components/deal-shelf/index"}});__wxCodeSpace__.addTemplateDependencies("shopping/pages/poi/poi",["shopping/tpls/feedback/feedback2","shopping/tpls/icon/icon"]);__wxCodeSpace__.addTemplateDependencies("shopping/tpls/feedback/feedback2",["shopping/tpls/icon/icon"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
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
function gz$gwx24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_1)return __WXML_GLOBAL__.ops_cached.$gwx24_1
__WXML_GLOBAL__.ops_cached.$gwx24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'user-feedback'])
Z([[2,'>'],[[7],[3,'commentsTotal']],[1,0]])
Z([3,'feedback-panel'])
Z([3,'fd-head'])
Z([[2,'==='],[[7],[3,'from']],[1,'poi']])
Z([[2,'?:'],[[7],[3,'isCallAppInPoi']],[[7],[3,'feedbackListToAppUrl']],[1,'']])
Z([3,'launchAppError'])
Z([3,'handleClick'])
Z([3,'fb-title callapp-btn'])
Z([[7],[3,'genre']])
Z([[7],[3,'type']])
Z([a,[3,'/mt/pages/comment/comment?id\x3d'],[[7],[3,'id']],[3,'\x26total\x3d'],[[7],[3,'commentsTotal']],[3,'\x26showType\x3d'],[[7],[3,'showType']]])
Z([3,'none'])
Z([[2,'?:'],[[7],[3,'isCallAppInPoi']],[1,'launchApp'],[1,'']])
Z([3,'gengduo'])
Z([3,'https://p0.meituan.net/wxapp/fabc6aa1cc1c4bc789ef09d32cf40ba3636.png'])
Z(z[7])
Z([3,'fd-head-score'])
Z(z[9])
Z(z[10])
Z([3,''])
Z([[7],[3,'isCallAppInPoi']])
Z(z[4])
Z([[2,'&&'],[[2,'==='],[[7],[3,'currentType']],[1,1]],[[2,'==='],[[7],[3,'from']],[1,'poi']]])
Z([3,'fb-score-view'])
Z([[8],'scoreArr',[[7],[3,'scoreArr']]])
Z([3,'score-tpl'])
Z([[2,'!=='],[[7],[3,'showType']],[1,'food']])
Z(z[23])
Z([[7],[3,'tags']])
Z([[7],[3,'index']])
Z([[2,'<'],[[7],[3,'index']],[1,7]])
Z([3,'commentIndex'])
Z([[7],[3,'comments']])
Z([[7],[3,'commentIndex']])
Z(z[7])
Z([3,'feedback-item'])
Z(z[9])
Z(z[10])
Z(z[20])
Z(z[21])
Z([3,'fb-user-img'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([3,'fb-user-avatar'])
Z(z[42])
Z(z[43])
Z([3,'https://p1.meituan.net/wxapp/cb6a54c48c3503cd2e5381e969cb760515054.png'])
Z([3,'fb-user-feedback'])
Z([3,'fb-user-name'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'platform']],[1,2]])
Z([3,'vip-icon'])
Z([a,[3,'/mt/imgs/vip/vip_'],[[6],[[7],[3,'item']],[3,'userLevel']],[3,'.png']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'platform']],[1,1]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'userLevel']],[1,0]]])
Z([3,'dp-vip-icon'])
Z([a,[3,'/mt/imgs/vip/dp_vip_'],z[51][2],z[51][3]])
Z([[2,'==='],[[7],[3,'showType']],[1,'food']])
Z([3,'fb-score'])
Z([[6],[[7],[3,'item']],[3,'starArr']])
Z(z[30])
Z([[2,'==='],[[7],[3,'item']],[1,1]])
Z([3,'score-star-icon'])
Z([3,'https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,2]])
Z(z[60])
Z([3,'https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,0]])
Z(z[60])
Z([3,'https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png'])
Z(z[55])
Z(z[27])
Z([[6],[[7],[3,'item']],[3,'isQuality']])
Z([3,'icon-quality'])
Z([3,'https://p1.meituan.net/travelcube/df3a3b9ef66efa5e5c959ce2db41b22f7736.png'])
Z([3,'fb-user-share-img'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'pics']])
Z(z[30])
Z([[2,'<'],[[7],[3,'index']],[1,4]])
Z([3,'showFeedbackImg'])
Z([3,'fb-share-img'])
Z(z[34])
Z([[6],[[7],[3,'img']],[3,'url']])
Z(z[81])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'pics']],[3,'length']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'comments']],[3,'length']],[1,0]])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([a,z[11][1],z[11][2],z[11][3],z[11][4],z[11][5],z[11][6]])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx24_1);return __WXML_GLOBAL__.ops_cached.$gwx24_1
}
function gz$gwx24_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_2)return __WXML_GLOBAL__.ops_cached.$gwx24_2
__WXML_GLOBAL__.ops_cached.$gwx24_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'score-tpl'])
Z([[7],[3,'scoreArr']])
Z(z[1])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'item']],[1,1]])
Z([3,'score-star-icon'])
Z([3,'https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,2]])
Z(z[5])
Z([3,'https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,0]])
Z(z[5])
Z([3,'https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png'])
Z([3,'location-icon'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/wxapp/412d290f253b2caeb7710f325e5251a9906.png'])
Z([3,'yingye-icon'])
Z([3,'icon yingye-icon'])
Z([3,'https://p0.meituan.net/wxapp/10761a516da799a3e7f3d65eff2b55491701.png'])
Z([3,'baozhang-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/061e4dbdee71a284d328c0401e55f89a1237.png'])
Z([3,'user-icon'])
Z(z[14])
Z([3,'https://p0.meituan.net/wxapp/f9bae21d31907684c78e5c6cfc0348471207.png'])
Z([3,'ic-phone-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/f2dbd486058886a3a06a7f8f1be808eb1897.png'])
Z([3,'gray-phone-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/63cc06db327647d4b937a20a1ed19f4a1061.png'])
Z([3,'down-arrow'])
Z([3,'icon arrow-icon'])
Z([3,'https://p1.meituan.net/wxapp/98740ed755eeba10f7427e8004bbdf33595.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_2);return __WXML_GLOBAL__.ops_cached.$gwx24_2
}
__WXML_GLOBAL__.ops_set.$gwx24=z;
__WXML_GLOBAL__.ops_init.$gwx24=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./shopping/tpls/feedback/feedback2.wxml','../../tpls/icon/icon.wxml','./shopping/tpls/icon/icon.wxml'];d_[x[0]]={}
d_[x[0]]["user-feedback"]=function(e,s,r,gg){
var z=gz$gwx24_1()
var b=x[0]+':user-feedback'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/feedback/feedback2.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
var oH=_mz(z,'button',['appParameter',5,'binderror',1,'bindtap',2,'class',3,'data-genre',4,'data-type',5,'data-url',6,'hoverClass',7,'openType',8],[],e,s,gg)
var cI=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(oH,cI)
_(cF,oH)
}
var oJ=_mz(z,'view',['bindtap',16,'class',1,'data-genre',2,'data-type',3,'data-url',4],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,21,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,22,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,23,e,s,gg)){tM.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',24,e,s,gg)
var oP=_v()
_(eN,oP)
var xQ=_oz(z,26,e,s,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],1,1679)
var bO=_v()
_(eN,bO)
if(_oz(z,27,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
_(tM,eN)
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(fE,oJ)
var hG=_v()
_(fE,hG)
if(_oz(z,28,e,s,gg)){hG.wxVkey=1
var cT=_v()
_(hG,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
if(_oz(z,31,cW,oV,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
return oX
}
cT.wxXCkey=2
_2z(z,29,hU,e,s,gg,cT,'item','index','{{ index }}')
}
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
_(xC,fE)
var t1=_n('view')
var b3=_v()
_(t1,b3)
var o4=function(o6,x5,f7,gg){
var h9=_mz(z,'view',['bindtap',35,'class',1,'data-genre',2,'data-type',3,'data-url',4],[],o6,x5,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,40,o6,x5,gg)){o0.wxVkey=1
}
var cAB=_n('view')
_rz(z,cAB,'class',41,o6,x5,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,42,o6,x5,gg)){oBB.wxVkey=1
var lCB=_mz(z,'image',['class',43,'src',1],[],o6,x5,gg)
_(oBB,lCB)
}
else{oBB.wxVkey=2
var aDB=_mz(z,'image',['class',45,'src',1],[],o6,x5,gg)
_(oBB,aDB)
}
oBB.wxXCkey=1
oBB.wxXCkey=3
oBB.wxXCkey=3
_(h9,cAB)
var tEB=_n('view')
_rz(z,tEB,'class',47,o6,x5,gg)
var eFB=_n('view')
_rz(z,eFB,'class',48,o6,x5,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,49,o6,x5,gg)){bGB.wxVkey=1
var oJB=_mz(z,'image',['class',50,'src',1],[],o6,x5,gg)
_(bGB,oJB)
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,52,o6,x5,gg)){oHB.wxVkey=1
var fKB=_mz(z,'image',['class',53,'src',1],[],o6,x5,gg)
_(oHB,fKB)
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,55,o6,x5,gg)){xIB.wxVkey=1
}
bGB.wxXCkey=1
bGB.wxXCkey=3
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
_(tEB,eFB)
var cLB=_n('view')
_rz(z,cLB,'class',56,o6,x5,gg)
var oPB=_v()
_(cLB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_v()
_(eTB,oVB)
if(_oz(z,59,tSB,aRB,gg)){oVB.wxVkey=1
var fYB=_mz(z,'image',['class',60,'src',1],[],tSB,aRB,gg)
_(oVB,fYB)
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,62,tSB,aRB,gg)){xWB.wxVkey=1
var cZB=_mz(z,'image',['class',63,'src',1],[],tSB,aRB,gg)
_(xWB,cZB)
}
var oXB=_v()
_(eTB,oXB)
if(_oz(z,65,tSB,aRB,gg)){oXB.wxVkey=1
var h1B=_mz(z,'image',['class',66,'src',1],[],tSB,aRB,gg)
_(oXB,h1B)
}
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
return eTB
}
oPB.wxXCkey=4
_2z(z,57,lQB,o6,x5,gg,oPB,'item','index','{{ index }}')
var hMB=_v()
_(cLB,hMB)
if(_oz(z,68,o6,x5,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,69,o6,x5,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,70,o6,x5,gg)){cOB.wxVkey=1
var o2B=_mz(z,'image',['class',71,'src',1],[],o6,x5,gg)
_(cOB,o2B)
}
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
cOB.wxXCkey=3
_(tEB,cLB)
var c3B=_n('view')
_rz(z,c3B,'class',73,o6,x5,gg)
var l5B=_v()
_(c3B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
if(_oz(z,77,e8B,t7B,gg)){xAC.wxVkey=1
var oBC=_mz(z,'image',['bindtap',78,'class',1,'data-index',2,'data-url',3,'src',4],[],e8B,t7B,gg)
_(xAC,oBC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
return b9B
}
l5B.wxXCkey=4
_2z(z,75,a6B,o6,x5,gg,l5B,'img','index','{{ index }}')
var o4B=_v()
_(c3B,o4B)
if(_oz(z,83,o6,x5,gg)){o4B.wxVkey=1
}
o4B.wxXCkey=1
_(tEB,c3B)
_(h9,tEB)
o0.wxXCkey=1
_(f7,h9)
return f7
}
b3.wxXCkey=4
_2z(z,33,o4,e,s,gg,b3,'item','commentIndex','{{ commentIndex }}')
var e2=_v()
_(t1,e2)
if(_oz(z,84,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
_(xC,t1)
var oD=_v()
_(xC,oD)
if(_oz(z,85,e,s,gg)){oD.wxVkey=1
var fCC=_mz(z,'button',['appParameter',86,'binderror',1,'bindtap',2,'class',3,'data-genre',4,'data-type',5,'data-url',6,'hoverClass',7,'openType',8],[],e,s,gg)
var cDC=_mz(z,'image',['class',95,'src',1],[],e,s,gg)
_(fCC,cDC)
_(oD,fCC)
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx24_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
d_[x[2]]["score-tpl"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':score-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,4,cF,fE,gg)){cI.wxVkey=1
var aL=_mz(z,'image',['class',5,'src',1],[],cF,fE,gg)
_(cI,aL)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,7,cF,fE,gg)){oJ.wxVkey=1
var tM=_mz(z,'image',['class',8,'src',1],[],cF,fE,gg)
_(oJ,tM)
}
var lK=_v()
_(hG,lK)
if(_oz(z,10,cF,fE,gg)){lK.wxVkey=1
var eN=_mz(z,'image',['class',11,'src',1],[],cF,fE,gg)
_(lK,eN)
}
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
return hG
}
xC.wxXCkey=4
_2z(z,2,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["location-icon"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':location-icon'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["yingye-icon"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':yingye-icon'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["baozhang-icon"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':baozhang-icon'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["user-icon"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':user-icon'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["ic-phone-icon"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':ic-phone-icon'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["gray-phone-icon"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':gray-phone-icon'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["down-arrow"]=function(e,s,r,gg){
var z=gz$gwx24_2()
var b=x[2]+':down-arrow'
r.wxVkey=b
gg.f=$gdc(f_["./shopping/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx24_2()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/tpls/feedback/feedback2.wxml'] = [$gwx24, './shopping/tpls/feedback/feedback2.wxml'];else __wxAppCode__['shopping/tpls/feedback/feedback2.wxml'] = $gwx24( './shopping/tpls/feedback/feedback2.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/tpls/icon/icon.wxml'] = [$gwx24, './shopping/tpls/icon/icon.wxml'];else __wxAppCode__['shopping/tpls/icon/icon.wxml'] = $gwx24( './shopping/tpls/icon/icon.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/components/deal-shelf/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.host=exports.cid=exports.category=void 0;var o=require("./utils/mp-common-sdk.es.js"),t=Symbol(),e=Symbol(),s=Symbol(),p=e;exports.host=p===t||p===s?"http://mapi.51ping.com":"https://mapi.dianping.com",exports.cid="mt"===o.WEAPP_PLATFORM?"c_gc_8ohwafss":"c_1ilqz4n8",exports.category="gc";
},{isPage:false,isComponent:false,currentFile:'shopping/components/deal-shelf/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/components/deal-shelf/utils/mp-common-sdk.es.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCitySDK=exports.WEAPP_PLATFORM=exports.LX_DEBUG=void 0,exports.getLX=function(){var t,e,n,r;"mt"===u?r=null==(t=getApp())?void 0:t.lx:"dp"===u?(r=(null==(n=null==(e=getApp())?void 0:e.induction)?void 0:n.LX)||{}).setTag=r.set:r=require("../../../../npm/@analytics/wechat-sdk/lib/index.js");return{lx:r}},exports.jumpSdk=function(){return{back:p,redirectTo:d,navigateTo:f,switchTab:h,navigateToMiniProgram:m}},exports.requestSdk=void 0;var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../@babel/runtime/helpers/createClass"),o=(require("../../../../@babel/runtime/helpers/slicedToArray"),require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0})),u=exports.WEAPP_PLATFORM="wx734c1ad7b3562129"==(null==o?void 0:o.getAccountInfoSync().miniProgram.appId)?"dp":"mt";exports.LX_DEBUG=!1;var a,c,s=((a=s||{})[a.PORT_ERROR=0]="PORT_ERROR",a[a.BUSINESS_ERROR=1]="BUSINESS_ERROR",a[a.NULL=-1]="NULL",a),l={_locProm:null,_locCityProm:null,_cityProm:null,_ipGeoProm:null,_marsProm:null};c="mt"===u?function(){var t,e=(null==(t=getApp())?void 0:t.citySDK)||{};return{getCityInfo:function(t){return l._cityProm||(l._cityProm=new Promise((function(n,r){e.getCityInfo(t).then((function(t){l._cityProm=null,n(t)})).catch((function(t){l._cityProm=null,r(t)}))}))),l._cityProm},getLocalCity:function(t){return l._locCityProm||(l._locCityProm=new Promise((function(n,r){e.getLocalCity(t).then((function(t){l._locCityProm=null,n(t)})).catch((function(t){l._locCityProm=null,r(t)}))}))),l._locCityProm},setCityInfo:function(t){return e.setCityInfo(t)}}}:function(){var t,e=(null==(t=getApp())?void 0:t.bridge)||{},n=function(t){return{id:t.cityId,cityId:t.cityId,name:t.cityName,cityName:t.cityName,lat:t.latitude||"",lng:t.longitude||"",isOverseasCity:t.isOverseasCity,dpCityId:t.cityId}};return{getCityInfo:function(){return l._cityProm||(l._cityProm=new Promise((function(t,r){var i=e.getLbsSync();e.getCityAsync().then((function(e){var r=Object.assign(i,e);l._cityProm=null,t(n(r))})).catch((function(t){l._cityProm=null,r(t)}))}))),l._cityProm},getLocalCity:function(){return l._locCityProm||(l._locCityProm=new Promise((function(t,r){var i=e.getLbsSync();e.getLocCityAsync().then((function(e){var r=Object.assign(i,e);l._locCityProm=null,t(n(r))})).catch((function(t){l._locCityProm=null,r(t)}))}))),l._locCityProm}}};exports.getCitySDK=c;function p(){var t,e;"dp"===u?null==(e=null==(t=getApp())?void 0:t.navigation)||e.back():o.navigateBack()}function d(t){var e;"dp"===u?null==(e=getApp())||e.navigation.redirectTo(t):o.redirectTo(t)}function f(t){var e;"dp"===u?null==(e=getApp())||e.navigation.forwardTo(t):o.navigateTo(t)}function h(t){var e;"dp"===u?(t&&(t.type="tabbar"),null==(e=getApp())||e.navigation.forwardTo({opt:t})):o.switchTab(t)}function m(t){var e;"dp"===u?(t&&(t.type="miniprogram"),null==(e=getApp())||e.navigation.forwardTo({opt:t})):o.navigateToMiniProgram(t)}var y,v=new(function(){function t(){var e,n;r(this,t),this.dprequest=null==(n=null==(e=getApp())?void 0:e.bridge)?void 0:n.request,this.defaultOption={method:"GET",header:{}}}var o,u,a;return i(t,[{key:"get",value:(a=n(e().mark((function t(n,r,i){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",this.wxRequest({url:n,data:r,method:"GET",header:i}));case 1:case"end":return t.stop()}}),t,this)}))),function(t,e,n){return a.apply(this,arguments)})},{key:"post",value:(u=n(e().mark((function t(n,r,i){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",this.wxRequest({url:n,data:r,method:"POST",header:i}));case 1:case"end":return t.stop()}}),t,this)}))),function(t,e,n){return u.apply(this,arguments)})},{key:"wxRequest",value:(o=n(e().mark((function t(n){var r,i,o,u,a,c,s=this;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=null==(r=getApp())?void 0:r.userData,o=i.$userid,u=i.$dpAccessToken,a=Object.assign({},this.defaultHeader,null==n?void 0:n.header,{token:u,userId:o}),c=Object.assign({},this.defaultOption,n,{header:a}),t.abrupt("return",new Promise((function(t,e){s.dprequest(c).then((function(e){t(e)})).catch((function(t){e(t)}))})));case 4:case"end":return t.stop()}}),t,this)}))),function(t){return o.apply(this,arguments)})}]),t}()),g=new(function(){function u(){r(this,u),this.app=getApp(),this.defaultHeader={isMicroMessenger:"true",appName:"meituan"},this.defaultOption={method:"GET",header:{}}}var a,c,s;return i(u,[{key:"get",value:(s=n(e().mark((function t(n,r,i){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",this.wxRequest({url:n,data:r,method:"GET",header:i}));case 1:case"end":return t.stop()}}),t,this)}))),function(t,e,n){return s.apply(this,arguments)})},{key:"post",value:(c=n(e().mark((function t(n,r,i){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",this.wxRequest({url:n,data:r,method:"POST",header:i}));case 1:case"end":return t.stop()}}),t,this)}))),function(t,e,n){return c.apply(this,arguments)})},{key:"wxRequest",value:(a=n(e().mark((function n(r){var i,u,a,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.app.globalData,u=i.userId,a=i.token,c=Object.assign({},this.defaultHeader,null==r?void 0:r.header,{token:a,userId:u}),s=Object.assign({},this.defaultOption,r,{header:c}),e.abrupt("return",new Promise((function(e,n){o.request(t(t({},s),{},{success:function(t){return e(t)},fail:function(t){return n(t)}}))})));case 4:case"end":return e.stop()}}),n,this)}))),function(t){return a.apply(this,arguments)})}]),u}());y="mt"===u?g:v;exports.requestSdk=y;
},{isPage:false,isComponent:false,currentFile:'shopping/components/deal-shelf/utils/mp-common-sdk.es.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/index/components/component-share/WXcanvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.WXCanvas=void 0;var t=require("../../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../../@babel/runtime/helpers/createClass"),i=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0});exports.WXCanvas=function(){function o(e,n){t(this,o),this.id=e,this.ctx=i.createCanvasContext(e,n),this.comp=n;var a=i.getSystemInfoSync();this.factor=a.screenWidth/750}return e(o,[{key:"toPx",value:function(t){return t*this.factor}},{key:"drawRect",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(i){t.ctx.save(),t.ctx.setFillStyle(e.color),t.ctx.fillRect(t.toPx(e.x),t.toPx(e.y),t.toPx(e.width),t.toPx(e.height)),t.ctx.restore(),i()}))}},{key:"drawText",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(i){t.ctx.save(),t.ctx.setFillStyle(e.color||"#333"),t.ctx.setFontSize(t.toPx(e.size||30)),e.font&&(t.ctx.font=e.font||""),t.ctx.fillText(e.text||"",t.toPx(e.x||0),t.toPx(e.y||0)),t.ctx.restore(),i()}))}},{key:"loadImage",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return new Promise((function(e){if(t.indexOf("https:")>-1||t.indexOf("http:")>-1){if(0===t.indexOf("http://tmp")||0===t.indexOf("https://tmp"))return void e(t);i.downloadFile({url:t,success:function(i){i.tempFilePath?e(i.tempFilePath):(console.log("图片加载失败, tempFilePath",t,i),e(t))},fail:function(i){console.log("图片加载失败",i),e(t)}})}else e(t)}))}},{key:"drawImage",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(i){t.loadImage(e.url).then((function(o){t.ctx.save(),e.radius&&t.drawRadiusRect(t.toPx(e.x),t.toPx(e.y),t.toPx(e.width),t.toPx(e.height),t.toPx(e.radius),e.bcolor||"#ffffff"),t.ctx.drawImage(o,t.toPx(e.x||0),t.toPx(e.y||0),t.toPx(e.width),t.toPx(e.height)),t.ctx.restore(),i()}))}))}},{key:"draw",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=e.map((function(e){switch(e.type){case"text":return t.drawText(e);case"image":return t.drawImage(e);case"rect":return t.drawRect(e);default:return console.log("未声明类型type，或不支持此类型"),Promise.resolve()}}));return Promise.all(i)}},{key:"saveTempFile",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(o,n){t.ctx.draw(!0,(function(){setTimeout((function(){i.canvasToTempFilePath({x:t.toPx(e.x||0),y:t.toPx(e.y||0),width:t.toPx(e.width),height:t.toPx(e.height),destWidth:t.toPx(e.dWidth),destHeight:t.toPx(e.dheight),fileType:e.fileType?e.fileType:"jpg",quality:e.quality?e.quality:1,canvasId:t.id,success:function(t){o(t.tempFilePath)},fail:function(t){console.log(t),n(t)}},t.comp)}),400)}))}))}},{key:"saveImageToPhotos",value:function(t){return new Promise((function(e,o){i.saveImageToPhotosAlbum({filePath:t,_mt:{sceneToken:"dp-18139779dd3e3e07"},success:function(t){e(t)},fail:function(t){o(t)}})}))}},{key:"save",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return this.saveTempFile(e).then((function(e){return t.saveImageToPhotos(e)}))}},{key:"drawRadiusRect",value:function(t,e,i,o,n,a){this.ctx.beginPath(),this.ctx.moveTo(t+n,e),this.ctx.lineTo(t+i-n,e),this.ctx.arc(t+i-n,e+n,n,-.5*Math.PI,0),this.ctx.lineTo(t+i,e+o-n),this.ctx.arc(t+i-n,e+o-n,n,0,.5*Math.PI),this.ctx.lineTo(t+n,e+o),this.ctx.arc(t+n,e+o-n,n,.5*Math.PI,1*Math.PI),this.ctx.lineTo(t,e+n),this.ctx.arc(t+n,e+n,n,1*Math.PI,1.5*Math.PI),this.ctx.setStrokeStyle(a),this.ctx.stroke(),this.ctx.closePath(),this.ctx.clip()}},{key:"clearRect",value:function(t,e,i,o){this.ctx.clearRect(t,e,this.toPx(i),this.toPx(o))}}]),o}();
},{isPage:false,isComponent:false,currentFile:'shopping/index/components/component-share/WXcanvas.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/pages/poi/poi-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/util.js"),t="https://p0.meituan.net/codeman/a561feca08e38fcbcf3e88d6c69d47e559018.jpg@110w_110h_1e_1c_100Q";module.exports={getShareImgData:function(a){return new Promise((function(c){var o={type:"rect",x:0,y:0,width:490,height:690,color:"#ffffff"},i={type:"image",url:a.headIcon,x:30,y:68,width:430,height:430,radius:24,bcolor:"#D9D9D9"},n={type:"text",text:"吃 喝 玩 乐  尽 在 美 团",size:21,x:141,y:44,color:"#848484"},p={type:"text",text:a.name.length>16?a.name.slice(0,14)+"...":a.name,size:21,x:30,y:550,color:"#333333",font:"normal bold 10px arial,sans-serif"},r={type:"text",size:18,text:a.score+"分",x:150,y:585,color:"#FA952F"},s={0:"https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png",1:"https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png",2:"https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png"},d=[];a.scoreArr.map((function(e,t){d.push({type:"image",url:s[e],width:18,height:18,x:30+22*t,y:568})}));var x={type:"text",text:a.avgPrice?"￥".concat(a.avgPrice,"/人"):"",size:16,x:200,y:585,color:"#999999"},h={type:"text",text:a.address.length>16?a.address.slice(0,14)+"...":a.address,size:19,x:30,y:616,color:"#333333"},f={type:"text",text:a.phone,size:19,x:30,y:649,color:"#333333"},l={type:"text",text:"长按识别小程序码",size:15,x:340,y:650,color:"#999999"},u={type:"image",url:t,x:350,y:520,height:110,width:110};e.request({url:"".concat("https://web.meituan.com/web/wx/QRCode?","scene=").concat(encodeURIComponent("id=".concat(a.id)),"&page=shopping/pages/poi/poi")}).then((function(a){u.url=0==a.data.code&&a.data.data?e.formatImageUrl(a.data.data,"110w_110h_1e_1c","wifi","https"):t,c([o,i,n,p,r].concat(d,[x,h,f,u,l]))})).catch((function(){c([o,i,n,p,r].concat(d,[x,h,f,u,l]))}))}))}};
},{isPage:false,isComponent:false,currentFile:'shopping/pages/poi/poi-share.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/utils/commonPoi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),e=require("./util.js"),a=require("./config.js"),n=getApp().lx,o=getApp(),i="b_group_b_s86wsy0j_mv",c="b_group_9y1q0lyt_mv",r=null,s=null;function l(){if(t.canIUse("createSelectorQuery")){var a=this,i=[];a.createSelectorQuery().selectAll(".deal-item").boundingClientRect().exec((function(t){t[0]&&(i=t[0].map((function(t){var e=t.dataset,n=e.id,o=e.index,i=e.type;return t.bottom+=a.scrollTop,t.top+=a.scrollTop,t.dataset.vallab=JSON.stringify({poi_id:a.extraData.poiId,share_scene:"",type:i,id:n,index:o}),t})),s||(s=new e.ViewGA({visibleHeight:o.globalData.sysInfo.windowHeight,percent:.7,lx:n,bid:c})),s.addDots(i),s.init())}))}}function u(t,n,o){var i=this,c=a.poiAlunmApi,r=t.id;e.request({url:"".concat(c).concat(r),mtsi:!0,success:function(t){n&&n.call(i,t.data)},fail:function(t){o&&o.call(i,t)}})}function d(t){var n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],o=arguments.length>2?arguments[2]:void 0,i=arguments.length>3?arguments[3]:void 0,c=this,r="".concat(a.commentsApiPrefix).concat(this.extraData.poiId,"/comments"),s={offset:0,limit:3,id:this.extraData.poiId,isFusion:n};switch(t){case 1:s.sortType=2,s.type=1;break;case 2:s.sortType=1,s.type=3;break;case 3:s.hasPic=!0,s.type=3}e.request({url:r,data:s,mtsi:!0,success:function(a){var n=a.data;n.comments&&n.comments.forEach((function(t){var a=t.star/10;t.starArr=e.getScoreArr(a),t.modifyTime=e.formatDate(new Date(t.modifyTime),"-"),t.picUrls=t.pics.map((function(t){return t.url})),t.flod=!0})),1===t?c.setData({comments:n.comments,currentType:t,commentsTotal:n.total}):c.setData({comments:n.comments,currentType:t}),o&&o.call(c,a.data)},fail:function(t){i&&i.call(c,t)}})}function m(){if(t.canIUse("createSelectorQuery")){var a=this;a.createSelectorQuery().selectAll(".feedback-panel").boundingClientRect().exec((function(t){t[0]&&(t[0].map((function(t){t.bottom+=a.scrollTop,t.top+=a.scrollTop})),console.log(t[0],"feedback"),r?r.val_lab={poi_id:a.extraData.poiId,share_scene:""}:r=new e.ViewGA({visibleHeight:o.globalData.sysInfo.windowHeight,val_lab:{poi_id:a.extraData.poiId,share_scene:""},lx:n,bid:i}),r.addDots(t[0]),r.init())}))}}function p(t){var n=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=this;e.request({url:"".concat(a.commentsApiPrefix).concat(t,"/overallcomment?isFusion=").concat(n),mtsi:!0,success:function(t){var e=t.data;o.setData({score:e.avgScore,scoreRank:e.scoreRank,positiveRating:e.positiveRating})}})}function f(t){var n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],o=this;e.request({url:"".concat(a.commentsApiPrefix).concat(t,"/commenttags?isFusion=").concat(n),mtsi:!0,success:function(t){var e=t.data;o.setData({tags:e})}})}function g(e,a){var n=this;t.setStorage({key:e,data:a,success:function(){n.setData({isCallAppInPoi:!1})}})}module.exports={getAllPoiInfo:function(){return e.request({url:a.allPoiInfo,method:"GET",mtsi:!0,data:{poiId:this.extraData.poiId,isDaoZong:!0}})},getPoiBasicInfo:function(t){var a=t.data;return a.headIcon&&(a.headIcon=e.fixImageUrl(a.headIcon)),a.squareimgurl&&(a.squareimgurl=e.fixImageUrl(a.headIcon)),a.scoreArr=e.getScoreArr(a.score||0),a.featureMenus=a.featureMenus&&a.featureMenus.split(",").slice(0,20),a},getNear:function(t,n){var i=this,c="".concat(a.nearsApi).concat(this.extraData.poiId);e.request({url:c,mtsi:!0,data:{uuid:o.globalData.uuid,ci:t.id,version_name:"",mypos:"".concat(n.lat,",").concat(n.lng)},success:function(t){console.log("附近推荐",t.data),t&&t.data&&t.data.data&&(t.data.data.forEach((function(t){t.imageUrl=e.formatImgURI(t.imageUrl,{w:200,h:200,e:1,c:1}),t.url=t.url.indexOf("?")>-1?"".concat(t.url,"&lch=").concat("","agroup_bWXApp_cPOI_dRecoNearby"):"".concat(t.url,"?lch=").concat("","agroup_bWXApp_cPOI_dRecoNearby")})),i.setData({nears:t.data.data},(function(){setTimeout((function(){l.call(i)}),1500)})))}})},getDacheInfo:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"MTMP_MEISHI_POI_DETAIL_PAGE",i=this,c=t.id,r=t.name,s=t.lat,l=t.lng;o.getCityInfo({useIpGeo:!0}).then((function(t){return e.request({url:a.dacheInfoApi,query:{poiId:c,businessPage:n,cityId:t.id,poiName:r,poiLat:s,poiLng:l},mtsi:!0}).then((function(t){if(t&&t.data&&0===t.data.code&&t.data.entranceInfoV2){var e=t.data.entranceInfoV2;i.setData({dacheUrl:e.skipUrl})}}))}))},loadPageData:function(t){var e=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];u.call(this,{id:t},(function(t){this.setData({album:t})})),d.call(this,1,a,(function(){setTimeout((function(){m.call(e)}),1500)})),p.call(this,t,!1),f.call(this,t,a)},judgeCallAppInPoi:function(){var a=e.formatDate(new Date),n=t.getStorageSync("_backAppInPoiDate_"),i=o.globalData,c=i.scene,r=i.abTestParam;return 1036===c&&!r&&(!n||n!==a)},loadTuanComment:function(t){var e=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];d.call(this,1,a,(function(){e.setData({comments:e.data.comments.slice(0,2)})}))},handleClick:function(a){var n=a.currentTarget.dataset.url;this.data.isCallAppInPoi?g.call(this,"_backAppInPoiDate_",e.formatDate(new Date)):n&&"string"==typeof n&&t.navigateTo({url:"".concat(n)})},launchAppError:function(e){console.log("-------------唤起失败回调-------------",e);var a=e.currentTarget.dataset.url;"string"==typeof a&&a&&t.navigateTo({url:"".concat(a)})},openLocation:function(e){var a=e.currentTarget.dataset,n=a.lng,o=a.lat,i=a.title,c=a.address;t.openLocation({latitude:o,longitude:n,scale:28,address:c,name:i})},getComment:d,showFeedbackImg:function(e){var a=e.currentTarget.dataset.index,n=e.currentTarget.dataset.url;t.previewImage({_mt:{sceneToken:"dp-529b9042f1dc68c5"},current:n,urls:this.data.comments[a].picUrls})},commentFlod:function(t){var e=+t.currentTarget.dataset.index,a=this.data.comments;a[e].flod=!a[e].flod,this.setData({comments:a})}};
},{isPage:false,isComponent:false,currentFile:'shopping/utils/commonPoi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/utils/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={allPoiInfo:"https://i.meituan.com/wrapapi/allpoiinfo",nearsApi:"".concat("https://apimobile.meituan.com/group","/v2/recommend/nearstoredeals/poi/"),dacheInfoApi:"https://i.meituan.com/wrapapi/getdacheinfo",poiAlunmApi:"https://web.meituan.com/web/album/poi/",commentsApiPrefix:"https://web.meituan.com/web/poi/"};
},{isPage:false,isComponent:false,currentFile:'shopping/utils/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/utils/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.mtRequest=exports.MAPIhost=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/objectWithoutProperties"),r=["header"],i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0});exports.MAPIhost="https://mapi.dianping.com",exports.mtRequest=function(p){var s=p.header,a=t(p,r);return i.request(e(e({},a),{},{useSign:!0,header:e(e({},s),{},{minaname:"meituan-wxapp"})}))};
},{isPage:false,isComponent:false,currentFile:'shopping/utils/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("shopping/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof"),e=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),n=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),i=getApp();function o(t,e){var r,n,i,o;try{r=t.toString().split(".")[1].length}catch(t){r=0}try{n=e.toString().split(".")[1].length}catch(t){n=0}return o=Math.max(r,n),i=Math.pow(10,o),Number(((t*i-e*i)/i).toFixed(o))}function a(t){return(t=t.toString())[1]?t:"0"+t}function c(t){this.visibleHeight=t.visibleHeight,this.percent=t.percent||.7,this.bid=t.bid,this.viewDots=[],this.val_lab=t.val_lab,this.lx=t.lx}c.prototype={constructor:c,setValLab:function(t){this.val_lab=t},addDots:function(e){e instanceof Array?this.viewDots=[].concat(e):e&&"object"===t(e)&&this.viewDots.push(e)},check:function(t){var e=this,n=(t=t||0)+this.visibleHeight;this.viewDots.forEach((function(i){var o,a=(i.bottom-i.top)*e.percent;if(!i.report&&i.bottom-t>a&&n-i.top>a&&(i.dataset.hasads&&(o=i.dataset.adsshowurl)&&(0,r.request)(o),e.lx)){var c={};if(i.dataset.vallab)try{(c=JSON.parse(i.dataset.vallab)).trace=i.dataset.trace}catch(t){console.error(t)}i.top<=e.visibleHeight?c.view_type=0:c.view_type=1,e.lx.moduleView(e.bid,Object.assign(c,e.val_lab)),i.report=!0}})),this.removeReported()},clearList:function(){this.viewDots.length=0},removeReported:function(){var t=this;clearTimeout(this.removeFlag),this.removeFlag=setTimeout((function(){t.viewDots=t.viewDots.filter((function(t){return!t.report}))}),1e3)},init:function(){this.check()}};"function"!=typeof Object.assign&&(Object.assign=function(t){if(t){var e=[].slice.call(arguments,1)||[];return e.forEach((function(e){e&&Object.keys(e).forEach((function(r){t[r]=e[r]}))})),t}}),String.prototype.startsWith||(String.prototype.startsWith=function(t,e){return this.substr(!e||e<0?0:+e,t.length)===t}),n.reLaunch||(n.reLaunch=function(t){n.navigateBack(getCurrentPages().length),n.redirectTo(t)}),module.exports={fixImageUrl:function(t){return t.replace("/w.h/","/").replace("http:","https:")},getScoreArr:function(t){for(var e=[0,0,0,0,0],r=0;r<5;r++){var n=o(t,r);if(n>=.8)e[r]=1;else{if(!(n<=.2)){e[r]=2;break}e[r]=0}}return e},callShopPhone:function(t){var e=t.currentTarget.dataset.phone;if(e){var r=(e=e.split("/")).map((function(t){return"联系商家:"+t}));n.showActionSheet({itemList:r,success:function(t){if(!t.cancel){var r=e[t.tapIndex].replace(/-/g,"");r.length>10&&(0===r.indexOf("400")||0===r.indexOf("800"))&&(r=r.slice(0,10)+",,"+r.slice(10)),n.makePhoneCall({phoneNumber:r})}}})}},formatImgURI:function(t,r){r=Object.assign({},r),t=(t=decodeURIComponent(t)).replace("img.meituan.net","p0.meituan.net");var n=/p([0-1]{1})\.meituan\.net(\/[^@]+)@?(.*)?/;if(n.test(t)){var i=n.exec(t),o=e(i,4),a=(o[0],o[1]),c=o[2],s=o[3];c=c.replace("/w.h/","/");var u=Object.keys(r).map((function(t){return"".concat(r[t]).concat(t)})).join("_");return u&&(s=(s?"".concat(s,"|"):"")+u),a=[].reduce.call(c,(function(t,e){return t+e.charCodeAt(0)|0}),0)%2,"http://p".concat(a,".meituan.net").concat(c).concat(s?"@".concat(s):"")}return t},formatDate:function(t){return[t.getFullYear(),t.getMonth()+1,t.getDate()].map(a).join("/")},formatImageUrl:function(t,e,r,n){t=t||"";try{t=decodeURIComponent(t)}catch(e){console.error(e),console.error("=================="+t)}n=n?n+":":"";var i={"2g":"10Q","3g":"30Q","4g":"50Q",wifi:"50Q"},o="50Q";return i[(r+="").toLowerCase()]&&(o=i[r.toLowerCase()]),e=(e=e||"192w_192h_1e_1c")+"_"+o,e=t.indexOf("@")>0?"|"+e:/mss\.sankuai\.com/.test(t)?"":"@"+e,t.replace("/w.h/","/").replace("http:",n||"")+e},ViewGA:c,request:r.request,getParam:function(t,e){var r=e.match(new RegExp("".concat(t,"=(.*?)(&|$)")));return r?r[1]:""},reLogin:function(t){i.accountSDK.login().then((function(){n.redirectTo({url:"/shopping/pages/poi/poi?id=".concat(t)})}))}};
},{isPage:false,isComponent:false,currentFile:'shopping/utils/util.js'});$gwx24_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'handleCollect'])
Z([3,'pingtai'])
Z([a,[3,'collect-icon '],[[2,'?:'],[[7],[3,'bigIcon']],[1,'collect-icon-big'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSideBarCollect']],[1,'side-bar-collect-icon'],[[2,'?:'],[[7],[3,'isBottomTabs']],[1,'bottom-collect-icon'],[1,'']]]])
Z([[2,'?:'],[[7],[3,'isCollected']],[[7],[3,'activeCollectIcon']],[[7],[3,'defaultCollectIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_0=true;
var x=['./shopping/components/collection/collection.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_0_1()
var fE=_mz(z,'form',['bindsubmit',0,'data-source',1],[],e,s,gg)
var cF=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(fE,cF)
_(r,fE)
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/collection/collection.wxml'] = [$gwx24_XC_0, './shopping/components/collection/collection.wxml'];else __wxAppCode__['shopping/components/collection/collection.wxml'] = $gwx24_XC_0( './shopping/components/collection/collection.wxml' );
	;__wxRoute = "shopping/components/collection/collection";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/collection/collection.js";define("shopping/components/collection/collection.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),e=require("../../utils/util.js"),o=getApp(),a="https://apimobile.meituan.com/group/v1/user/";Component({properties:{oId:{type:String},type:{type:Number},uniqueType:{type:Number},bigIcon:{type:Boolean,value:!1},defaultCollectIcon:{type:String,value:"http://p0.meituan.net/codeman/90dd84637df5fca6ef4afe9c357bd2f02969.png"},activeCollectIcon:{type:String,value:"https://p1.meituan.net/travelcube/5ec8b11be29a83a56f426a52693d26d31958.png"},isSideBarCollect:{type:Boolean,value:!1},isBottomTabs:{type:Boolean,value:!1}},externalClasses:["collection-icon-class"],attached:function(){this.triggerEvent("topBarCollentMV")},ready:function(){this.getCollectStatus(this.properties.oId)},data:{isCollected:!1},methods:{handleCollect:function(){var n=this,i=[],c=[];i.push(this.properties.oId),c.push("".concat(this.properties.oId,"_").concat(this.properties.uniqueType)),this.getToken().then((function(l){if(l)if(n.data.isCollected){var s="".concat(a).concat(o.globalData.userId,"/delCollections");o.getCityInfo().then((function(a){e.request({url:s,data:{token:o.globalData.token,ci:a.id,type:n.properties.type,ids:i,deleteIds:c},method:"POST",type:"form",success:function(e){e&&e.data&&1==e.data.code&&(t.showToast({icon:"none",title:"取消收藏成功"}),n.setData({isCollected:!1}))}})}))}else{var u="".concat(a).concat(o.globalData.userId,"/addCollections");o.getCityInfo().then((function(a){e.request({url:u,data:{token:o.globalData.token,ci:a.id,type:n.properties.uniqueType,ids:i},type:"form",method:"POST",success:function(e){e&&e.data&&1==e.data.code&&(t.showToast({icon:"none",title:"收藏成功"}),n.setData({isCollected:!0}))}})}))}else o.accountSDK.login().then((function(){n.getCollectStatus(n.properties.oId)}));n.triggerEvent("handleCollect")}))},getCollectStatus:function(t){var n=this,i=[];i.push(t),this.getToken().then((function(c){if(c){var l="".concat(a).concat(o.globalData.userId,"/checkCollections");e.request({url:l,query:{token:o.globalData.token,type:n.properties.uniqueType,ids:i},method:"GET",success:function(e){if(e&&e.data&&1==e.data.code){var o=e.data.data.filter((function(e){return e==t}));n.setData({isCollected:o.length})}}})}else n.setData({isCollected:!1})}))},getToken:function(){var t=o.globalData.token;return new Promise((function(e){t?e(t):o.accountSDK.getAuthInfo().then((function(){e(o.globalData.token)}))}))}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/collection/collection.js'});require("shopping/components/collection/collection.js");$gwx24_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'isShow']])
Z([3,'countdown'])
Z([[7],[3,'timePrefix']])
Z([[12],[[7],[3,'Number']],[[5],[[7],[3,'day']]]])
Z([[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'shopping']],[[2,'>'],[[12],[[7],[3,'Number']],[[5],[[7],[3,'day']]]],[1,0]]]])
Z([[7],[3,'timeSuffix']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_1=true;
var x=['./shopping/components/deal-shelf/components/countdown/countdown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_1_1()
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',1,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,2,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,3,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,4,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(cI,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(oH,cI)
}
oH.wxXCkey=1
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/deal-shelf/components/countdown/countdown.wxml'] = [$gwx24_XC_1, './shopping/components/deal-shelf/components/countdown/countdown.wxml'];else __wxAppCode__['shopping/components/deal-shelf/components/countdown/countdown.wxml'] = $gwx24_XC_1( './shopping/components/deal-shelf/components/countdown/countdown.wxml' );
	;__wxRoute = "shopping/components/deal-shelf/components/countdown/countdown";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/deal-shelf/components/countdown/countdown.js";define("shopping/components/deal-shelf/components/countdown/countdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{endTime:{type:Number,value:0,observer:"_endTimeChange"},startTime:{type:Number,value:0,observer:"_endTimeChange"},type:{type:String,value:""},timePrefix:{type:String,value:""},timeSuffix:{type:String,value:""},item:{type:Object}},data:{day:"00",hour:"00",minute:"00",second:"00",isShow:!0},methods:{_endTimeChange:function(e){e>0&&this._countdown(e)},_countdown:function(e){var t=this,n=setInterval((function(){var o=(new Date).getTime(),r=Math.floor(e>o?e-o:(o-e)/1e3);if(r<=0)clearInterval(n),t.triggerEvent("countdownEnd",t.properties.item),t.setData({isShow:!1});else{var a=Math.floor(r/864e5),i=Math.floor(r%864e5/36e5),u=Math.floor(r%36e5/6e4),s=Math.floor(r%6e4/1e3);t.setData({day:a<10?"0"+a:a,hour:i<10?"0"+i:i,minute:u<10?"0"+u:u,second:s<10?"0"+s:s})}}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/deal-shelf/components/countdown/countdown.js'});require("shopping/components/deal-shelf/components/countdown/countdown.js");$gwx24_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'onClose'])
Z([a,[3,'mask '],[[2,'?:'],[[7],[3,'show']],[1,'mask-show'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'position']],[1,'top']],[1,'popup-container--top'],[1,'']]])
Z([a,[3,'z-index: '],[[7],[3,'zIndex']],[3,'; transition-duration: '],[[2,'/'],[[7],[3,'duration']],[1,1000]],[3,'s']])
Z([[6],[[7],[3,'promoDetail']],[3,'promoItems']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([3,'tag-icon'])
Z([3,'aspectFit'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'icon']],[3,'picUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_2=true;
var x=['./shopping/components/deal-shelf/components/promo-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_2_1()
var bO=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var oP=_v()
_(bO,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,5,fS,oR,gg)){oV.wxVkey=1
var cW=_mz(z,'image',['class',6,'mode',1,'src',2],[],fS,oR,gg)
_(oV,cW)
}
oV.wxXCkey=1
oV.wxXCkey=3
return cT
}
oP.wxXCkey=4
_2z(z,3,xQ,e,s,gg,oP,'item','index','index')
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/deal-shelf/components/promo-popup/index.wxml'] = [$gwx24_XC_2, './shopping/components/deal-shelf/components/promo-popup/index.wxml'];else __wxAppCode__['shopping/components/deal-shelf/components/promo-popup/index.wxml'] = $gwx24_XC_2( './shopping/components/deal-shelf/components/promo-popup/index.wxml' );
	;__wxRoute = "shopping/components/deal-shelf/components/promo-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/deal-shelf/components/promo-popup/index.js";define("shopping/components/deal-shelf/components/promo-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0},zIndex:{type:Number,value:100},duration:{type:Number,value:200},position:{type:String,value:"bottom"},promoDetail:{type:Object,value:null}},data:{},methods:{onClose:function(){this.triggerEvent("onClose")}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/deal-shelf/components/promo-popup/index.js'});require("shopping/components/deal-shelf/components/promo-popup/index.js");$gwx24_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[2,'&&'],[[7],[3,'productList']],[[2,'>'],[[6],[[7],[3,'productList']],[3,'length']],[1,0]]])
Z([3,'deal-shelf-container'])
Z([3,'deal-shelf-title'])
Z([3,'flex-item'])
Z([[2,'&&'],[[7],[3,'mainTitle']],[[6],[[7],[3,'mainTitle']],[3,'icon']]])
Z([3,'icon'])
Z([3,'scaleToFill'])
Z([[6],[[7],[3,'mainTitle']],[3,'icon']])
Z([[6],[[7],[3,'mainTitle']],[3,'title']])
Z([[6],[[7],[3,'mainTitle']],[3,'tags']])
Z([3,'index'])
Z([3,'tag-icon'])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'deal-shelf-filters'])
Z([[2,'&&'],[[7],[3,'filters']],[[2,'>='],[[6],[[7],[3,'filters']],[3,'length']],[[7],[3,'minShowNum']]]])
Z([1,true])
Z([3,'true'])
Z([1,false])
Z([3,'width: 100%'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'filters']],[[6],[[7],[3,'filters']],[3,'length']]],[[2,'>='],[[6],[[7],[3,'filters']],[3,'length']],[[7],[3,'minShowNum']]]],[[2,'||'],[[2,'!'],[[7],[3,'subFilters']]],[[2,'!'],[[6],[[7],[3,'subFilters']],[3,'length']]]]],[[2,'==='],[[7],[3,'showType']],[1,1]]])
Z([[2,'&&'],[[7],[3,'subFilters']],[[2,'>='],[[6],[[7],[3,'subFilters']],[3,'length']],[[7],[3,'childrenMinShowNum']]]])
Z(z[17])
Z(z[19])
Z(z[10])
Z([[7],[3,'productList']])
Z([3,'itemId'])
Z([[2,'?:'],[[7],[3,'isFolded']],[[2,'<'],[[7],[3,'index']],[[7],[3,'showNum']]],[1,true]])
Z([3,'goDetail'])
Z([3,'shelf-list-item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'pic']],[[6],[[6],[[7],[3,'item']],[3,'pic']],[3,'pic']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'pic']],[3,'pic']],[3,'picUrl']]])
Z([3,'item-left-container'])
Z([3,'item-pic'])
Z(z[6])
Z(z[32])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'pic']],[[6],[[6],[[7],[3,'item']],[3,'pic']],[3,'floatTags']]])
Z(z[10])
Z([3,'floatTagsContainer'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'icon']],[[6],[[6],[[7],[3,'item']],[3,'icon']],[3,'picUrl']]])
Z([[6],[[6],[[7],[3,'item']],[3,'icon']],[3,'n_style']])
Z([3,'aspectFill'])
Z(z[40])
Z([a,[3,'width:'],[[6],[[6],[[6],[[7],[3,'item']],[3,'icon']],[3,'n_imageSize']],[3,'width']],[3,'rpx; height:'],[[6],[[6],[[6],[[7],[3,'item']],[3,'icon']],[3,'n_imageSize']],[3,'height']],[3,'rpx;']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'label']],[[6],[[6],[[7],[3,'item']],[3,'label']],[3,'text']]])
Z([3,'item-middle-container'])
Z([3,'item-top'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'pic']]],[[6],[[7],[3,'item']],[3,'preTitleTag']]],[[6],[[6],[[7],[3,'item']],[3,'preTitleTag']],[3,'icon']]])
Z([3,'item-title-image'])
Z(z[6])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'preTitleTag']],[3,'icon']],[3,'picUrl']])
Z([a,[3,'width: '],[[2,'*'],[1,9],[[6],[[6],[[6],[[7],[3,'item']],[3,'preTitleTag']],[3,'icon']],[3,'aspectRadio']]],[3,'px']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'productTags']],[[6],[[6],[[7],[3,'item']],[3,'productTags']],[3,'length']]])
Z([[6],[[7],[3,'item']],[3,'productTags']])
Z(z[10])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([3,'item-bottom'])
Z([3,'item-price'])
Z([[6],[[7],[3,'item']],[3,'salePrice']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'vipPrice']],[[6],[[6],[[7],[3,'item']],[3,'vipPrice']],[3,'price']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'promo']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'promo']],[3,'length']],[1,0]]],[[2,'<'],[[2,'+'],[[6],[[6],[[7],[3,'item']],[3,'salePrice']],[3,'length']],[[6],[[6],[[7],[3,'item']],[3,'marketPrice']],[3,'length']]],[1,12]]])
Z([[6],[[7],[3,'item']],[3,'marketPrice']])
Z([[6],[[7],[3,'item']],[3,'priceBottomTags']])
Z([3,'item-price-label-children'])
Z([[6],[[7],[3,'item']],[3,'prePic']])
Z([3,'openPromoPopupFun'])
Z([3,'label-img-warp'])
Z([[6],[[7],[3,'item']],[3,'promoDetail']])
Z([a,[3,'border: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasBorder']],[1,'2rpx'],[1,'0rpx']],[3,'  solid '],[[6],[[7],[3,'item']],[3,'borderColor']],[3,';border-radius: '],[[2,'+'],[[2,'*'],[[6],[[7],[3,'item']],[3,'borderRadius']],[1,3]],[1,'rpx']],[3,';color: '],[[6],[[7],[3,'item']],[3,'textColor']],[3,'; background: '],[[6],[[7],[3,'item']],[3,'background']],[3,';']])
Z([3,''])
Z(z[70])
Z([3,'preferential-img'])
Z([3,'false'])
Z(z[6])
Z([[6],[[6],[[7],[3,'item']],[3,'prePic']],[3,'picUrl']])
Z([a,z[52][1],[[2,'*'],[1,16],[[6],[[6],[[7],[3,'item']],[3,'prePic']],[3,'aspectRadio']]],z[52][3]])
Z([3,'preferential-text-icon'])
Z(z[6])
Z([[6],[[6],[[7],[3,'item']],[3,'afterPic']],[3,'picUrl']])
Z([a,z[52][1],[[2,'*'],[1,16],[[6],[[6],[[7],[3,'item']],[3,'afterPic']],[3,'aspectRadio']]],z[52][3]])
Z([3,'item-right-container'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'btn']],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'name']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'warmUp']],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'startItem']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'btn']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'warmUp']],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'endItem']]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'startItem']]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'btn']]]])
Z([[6],[[7],[3,'item']],[3,'sale']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'purchase']],[[6],[[6],[[7],[3,'item']],[3,'purchase']],[3,'text']]])
Z([[6],[[7],[3,'item']],[3,'activityEndTime']])
Z([[6],[[6],[[7],[3,'item']],[3,'activityEndTime']],[3,'timestamp']])
Z([[6],[[6],[[7],[3,'item']],[3,'activityEndTime']],[3,'timePrefix']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'warmUp']],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'startItem']]])
Z([3,'countdownEnd'])
Z(z[31])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'startItem']],[3,'timestamp']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'startItem']],[3,'timePrefix']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'startItem']],[3,'timeSuffix']])
Z([3,'shopping'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'warmUp']],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'endItem']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'btn']]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'startItem']]]]])
Z(z[91])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'endItem']],[3,'timestamp']])
Z(z[31])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'endItem']],[3,'timePrefix']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'warmUp']],[3,'endItem']],[3,'timeSuffix']])
Z(z[96])
Z([[2,'&&'],[[7],[3,'moreInfo']],[[6],[[7],[3,'moreInfo']],[3,'text']]])
Z([3,'goJump'])
Z([3,'deal-shelf-bottom'])
Z([[7],[3,'moreInfo']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isFolded']],[[6],[[7],[3,'moreInfo']],[3,'jumpUrl']]],[[2,'>'],[[6],[[6],[[7],[3,'moreInfo']],[3,'jumpUrl']],[3,'length']],[1,0]]])
Z([1,'https://p0.meituan.net/scarlett/22896dbf19f8f5b4730e3d15c8a2ba1e750.png'])
Z([[2,'&&'],[[7],[3,'isFolded']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'moreInfo']],[3,'jumpUrl']]],[[2,'==='],[[6],[[6],[[7],[3,'moreInfo']],[3,'jumpUrl']],[3,'length']],[1,0]]]])
Z([1,'https://p0.meituan.net/scarlett/4e1509c153ec8be7ca2e6bcb5e0ed9d4859.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFolded']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'moreInfo']],[3,'jumpUrl']]],[[2,'==='],[[6],[[6],[[7],[3,'moreInfo']],[3,'jumpUrl']],[3,'length']],[1,0]]]])
Z([1,'https://p0.meituan.net/scarlett/d2c4be8f99aa9a49fd83141bd6ba1e36399.png'])
Z([3,'onClose'])
Z([[7],[3,'promoDetail']])
Z([[7],[3,'promoDetailShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_3=true;
var x=['./shopping/components/deal-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_3_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',1,e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',2,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',3,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,4,e,s,gg)){o4.wxVkey=1
var o6=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(o4,o6)
}
var x5=_v()
_(b3,x5)
if(_oz(z,8,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
o4.wxXCkey=3
x5.wxXCkey=1
_(e2,b3)
var f7=_v()
_(e2,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_mz(z,'image',['class',11,'mode',1,'src',2],[],o0,h9,gg)
_(cAB,lCB)
return cAB
}
f7.wxXCkey=4
_2z(z,9,c8,e,s,gg,f7,'item','index','index')
_(aZ,e2)
var aDB=_n('view')
_rz(z,aDB,'class',14,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,15,e,s,gg)){tEB.wxVkey=1
var oHB=_mz(z,'scroll-view',['scrollWithAnimation',-1,'enhanced',16,'scrollX',1,'showScrollbar',2,'style',3],[],e,s,gg)
_(tEB,oHB)
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,20,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,21,e,s,gg)){bGB.wxVkey=1
var xIB=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',22,'style',1],[],e,s,gg)
_(bGB,xIB)
}
tEB.wxXCkey=1
tEB.wxXCkey=3
eFB.wxXCkey=1
bGB.wxXCkey=1
bGB.wxXCkey=3
_(aZ,aDB)
var oJB=_v()
_(aZ,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
if(_oz(z,27,hMB,cLB,gg)){oPB.wxVkey=1
var lQB=_mz(z,'view',['bindtap',28,'class',1,'data-index',2,'data-tab',3],[],hMB,cLB,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,32,hMB,cLB,gg)){aRB.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',33,hMB,cLB,gg)
var eTB=_mz(z,'image',['class',34,'mode',1,'src',2],[],hMB,cLB,gg)
_(tSB,eTB)
var bUB=_v()
_(tSB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_n('view')
_rz(z,h1B,'class',39,oXB,xWB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,40,oXB,xWB,gg)){o2B.wxVkey=1
var c3B=_mz(z,'image',['class',41,'mode',1,'src',2,'style',3],[],oXB,xWB,gg)
_(o2B,c3B)
}
else if(_oz(z,45,oXB,xWB,gg)){o2B.wxVkey=2
}
o2B.wxXCkey=1
o2B.wxXCkey=3
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=4
_2z(z,37,oVB,hMB,cLB,gg,bUB,'item','index','index')
_(aRB,tSB)
}
var o4B=_n('view')
_rz(z,o4B,'class',46,hMB,cLB,gg)
var l5B=_n('view')
_rz(z,l5B,'class',47,hMB,cLB,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,48,hMB,cLB,gg)){a6B.wxVkey=1
var e8B=_mz(z,'image',['class',49,'mode',1,'src',2,'style',3],[],hMB,cLB,gg)
_(a6B,e8B)
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,53,hMB,cLB,gg)){t7B.wxVkey=1
var b9B=_v()
_(t7B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_v()
_(fCC,hEC)
if(_oz(z,56,oBC,xAC,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
return fCC
}
b9B.wxXCkey=2
_2z(z,54,o0B,hMB,cLB,gg,b9B,'item','index','index')
}
a6B.wxXCkey=1
a6B.wxXCkey=3
t7B.wxXCkey=1
_(o4B,l5B)
var oFC=_n('view')
_rz(z,oFC,'class',57,hMB,cLB,gg)
var cGC=_n('view')
_rz(z,cGC,'class',58,hMB,cLB,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,59,hMB,cLB,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,60,hMB,cLB,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
if(_oz(z,61,hMB,cLB,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(cGC,tKC)
if(_oz(z,62,hMB,cLB,gg)){tKC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
_(oFC,cGC)
var eLC=_v()
_(oFC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_n('view')
_rz(z,cRC,'class',64,xOC,oNC,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,65,xOC,oNC,gg)){hSC.wxVkey=1
var oTC=_mz(z,'view',['catchtap',66,'class',1,'data-promodetail',2,'style',3],[],xOC,oNC,gg)
var cUC=_mz(z,'image',['binderror',70,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'style',6],[],xOC,oNC,gg)
_(oTC,cUC)
var oVC=_mz(z,'image',['class',77,'mode',1,'src',2,'style',3],[],xOC,oNC,gg)
_(oTC,oVC)
_(hSC,oTC)
}
else{hSC.wxVkey=2
}
hSC.wxXCkey=1
hSC.wxXCkey=3
_(oPC,cRC)
return oPC
}
eLC.wxXCkey=4
_2z(z,63,bMC,hMB,cLB,gg,eLC,'item','index','')
_(o4B,oFC)
_(lQB,o4B)
var lWC=_n('view')
_rz(z,lWC,'class',81,hMB,cLB,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,82,hMB,cLB,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,83,hMB,cLB,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(lWC,eZC)
if(_oz(z,84,hMB,cLB,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(lWC,b1C)
if(_oz(z,85,hMB,cLB,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(lWC,o2C)
if(_oz(z,86,hMB,cLB,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(lWC,x3C)
if(_oz(z,87,hMB,cLB,gg)){x3C.wxVkey=1
var c6C=_mz(z,'countdown',['endTime',88,'timePrefix',1],[],hMB,cLB,gg)
_(x3C,c6C)
}
var o4C=_v()
_(lWC,o4C)
if(_oz(z,90,hMB,cLB,gg)){o4C.wxVkey=1
var h7C=_mz(z,'countdown',['bind:countdownEnd',91,'item',1,'startTime',2,'timePrefix',3,'timeSuffix',4,'type',5],[],hMB,cLB,gg)
_(o4C,h7C)
}
var f5C=_v()
_(lWC,f5C)
if(_oz(z,97,hMB,cLB,gg)){f5C.wxVkey=1
var o8C=_mz(z,'countdown',['bind:countdownEnd',98,'endTime',1,'item',2,'timePrefix',3,'timeSuffix',4,'type',5],[],hMB,cLB,gg)
_(f5C,o8C)
}
aXC.wxXCkey=1
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
o2C.wxXCkey=1
x3C.wxXCkey=1
x3C.wxXCkey=3
o4C.wxXCkey=1
o4C.wxXCkey=3
f5C.wxXCkey=1
f5C.wxXCkey=3
_(lQB,lWC)
aRB.wxXCkey=1
aRB.wxXCkey=3
_(oPB,lQB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
return oNB
}
oJB.wxXCkey=4
_2z(z,25,fKB,e,s,gg,oJB,'item','index','itemId')
var t1=_v()
_(aZ,t1)
if(_oz(z,104,e,s,gg)){t1.wxVkey=1
var c9C=_mz(z,'view',['bindtap',105,'class',1,'data-moreInfo',2],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,108,e,s,gg)){o0C.wxVkey=1
var lAD=_n('image')
_rz(z,lAD,'src',109,e,s,gg)
_(o0C,lAD)
}
else if(_oz(z,110,e,s,gg)){o0C.wxVkey=2
var aBD=_n('image')
_rz(z,aBD,'src',111,e,s,gg)
_(o0C,aBD)
}
else if(_oz(z,112,e,s,gg)){o0C.wxVkey=3
var tCD=_n('image')
_rz(z,tCD,'src',113,e,s,gg)
_(o0C,tCD)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
o0C.wxXCkey=3
o0C.wxXCkey=3
_(t1,c9C)
}
var eDD=_mz(z,'promo-popup',['bind:onClose',114,'promoDetail',1,'show',2],[],e,s,gg)
_(aZ,eDD)
t1.wxXCkey=1
t1.wxXCkey=3
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/deal-shelf/index.wxml'] = [$gwx24_XC_3, './shopping/components/deal-shelf/index.wxml'];else __wxAppCode__['shopping/components/deal-shelf/index.wxml'] = $gwx24_XC_3( './shopping/components/deal-shelf/index.wxml' );
	;__wxRoute = "shopping/components/deal-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/deal-shelf/index.js";define("shopping/components/deal-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("./config.js"),i=require("./utils/mp-common-sdk.es.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),s=getApp(),n=(0,i.getLX)().lx,c=(0,i.getCitySDK)(),d=(0,i.jumpSdk)(),l="mt"===i.WEAPP_PLATFORM?202:102,u="/api/dzviewscene/productshelf/dzdealshelf",b="/api/dzviewscene/productshelf/dzshelfdeals";Component({properties:{shopId:{type:Number|String,observer:"fetchDealShelfData"},sceneCode:{type:String,value:"",observer:"getSceneCode"}},data:{mainTitle:{},filters:[],showType:1,subFilters:[],filterProducts:[],productList:[],activeTab:0,activeSubTab:0,showNum:0,moreInfo:{},lxBid:{},observer:null,lxRecord:{},isFolded:!0,ocean:{},firstTabObserver:null,subTabObserver:null,productAreaObserver:null,moreAreaObserver:null,wholeObserver:null,currentFilterBtnId:0,hasNotClickedStatus:1,minShowNum:0,childrenMinShowNum:0,promoDetail:{},promoDetailShow:!1},methods:{openPromoPopupFun:function(e){var t=e.currentTarget.dataset.promodetail;this.setData({promoDetail:t,promoDetailShow:!0})},onClose:function(){this.setData({promoDetailShow:!1})},warmUpJump:function(e){var t=e.currentTarget.dataset.but;d.navigateTo({url:t.jumpUrl})},countdownEnd:function(e){var t=this.data.productList,a=e.detail;t.forEach((function(e){e.itemId===a.itemId&&(e.warmUp&&e.warmUp.startItem&&!e.btn&&(e.warmUp.startItem=null),e.btn=null)})),this.setData({productList:t})},handleShelfProducts:function(e){return e.map((function(e){return e.productAreas?(e.productAreas=e.productAreas.map((function(e){return e.itemArea||e.itemArea.productItems?(e.itemArea.productItems=e.itemArea.productItems.map((function(e){if(e.pic&&e.pic.floatTags&&e.pic.floatTags.length&&(e.pic.floatTags=e.pic.floatTags.map((function(e){if(e.icon&&e.icon.picUrl){var t=e.icon.aspectRadio||2.7778,a=e.icon.picHeight||(36*t>132?132/t:36),r={height:a,width:Math.ceil(a*t)};switch(e.position){case 0:e.icon.n_style="headImageIconAround",e.icon.n_imageSize={height:132,width:132};break;case 1:default:e.icon.n_style="headImageIconLeftTop",e.icon.n_imageSize=r;break;case 2:e.icon.n_style="headImageIconRightTop",e.icon.n_imageSize=r;break;case 3:e.icon.n_style="headImageIconRightBottom",e.icon.n_imageSize=r;break;case 4:e.icon.n_style="headImageIconLeftBottom",e.icon.n_imageSize=r}}else if(e.label&&e.label.text){switch(e.position||1){case 1:e.label.n_style="headImageIconLeftTop";break;case 2:e.label.n_style="headImageIconRightTop";break;case 3:e.label.n_style="headImageIconRightBottom";break;case 4:e.label.n_style="headImageIconLeftBottom"}}return e}))),e.bottomTags||(e.bottomTags=[]),e.bottomTags=e.bottomTags.map((function(e){if(!e.text||0===e.text.length)return e;var t;try{t=JSON.parse(e.text)}catch(e){}return e.text=t,e})),e.productRichTags||e.productTags){var t=[];e.productRichTags&&e.productRichTags.length>0?t=e.productRichTags.map((function(e){return e.text})):e.productTags&&e.productTags.length>0&&(t=e.productTags.map((function(e){var t;try{t=JSON.parse(e)}catch(e){}return t&&t.text?t.text:e}))),e.productTags=t}return e})),e):e})),e):e}))},updateShelfListData:function(e){var t=this;this.setData({productList:e.productAreas&&e.productAreas.length>0&&e.productAreas[0]&&e.productAreas[0].itemArea&&e.productAreas[0].itemArea.productItems,showNum:e.productAreas&&e.productAreas.length>0&&e.productAreas[0]&&e.productAreas[0].itemArea&&e.productAreas[0].itemArea.defaultShowNum,moreInfo:e.productAreas&&e.productAreas.length>0&&e.productAreas[0]&&e.productAreas[0].more,currentFilterBtnId:e.filterBtnId}),o.nextTick((function(){t.observe()}))},gcshelfLog:function(e){console.log("gcshelflog "+e)},fetchDealShelfData:function(e){var d=this;return a(t().mark((function a(){var b,h,f,g,m,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,c.getCityInfo();case 4:b=t.sent,d.shopId=e,h=d,f=b.id||10,g=b.lng,m=b.lat,p={shopuuid:"",shopid:e,cityid:f,platform:l,lng:g,lat:m,sceneCode:h.data.sceneCode,token:s.globalData.token||"",uuid:s.globalData.uuid||o.getStorageSync("uuid")||""},i.requestSdk.wxRequest({url:r.host+u,data:p,useSign:!0,useSignAndSiua:!0}).then((function(e){if(200===e.data.code&&e.data.msg&&e.data.msg.shelfComponent){var t=e.data.msg.shelfComponent,a=h.handleShelfProducts(t?t.filterIdAndProductAreas:[]);h.setData({mainTitle:t&&t.mainTitle,showType:t&&t.filter&&t.filter.showType,filters:t&&t.filter&&t.filter.filterBtns,filterProducts:a,minShowNum:t&&t.filter&&t.filter.minShowNum,ocean:e.data.msg.ocean}),h.setData({subFilters:h.data.filters&&h.data.filters.length>0&&h.data.filters[0].children||[],childrenMinShowNum:h.data.filters&&h.data.filters.length>0&&h.data.filters[0].childrenMinShowNum,activeTab:h.data.filters&&h.data.filters.length>0&&h.data.filters[0].filterBtnId||0,activeSubTab:h.data.filters&&h.data.filters.length>0&&h.data.filters[0].children&&h.data.filters[0].children.length>0&&h.data.filters[0].children[0].filterBtnId||0}),h.getProductInfo(),h.data.filterProducts&&h.data.filterProducts.length>0&&h.data.filterProducts.forEach((function(e){(e.filterBtnId===h.data.activeTab||e.filterBtnId===h.data.activeSubTab)&&e.productAreas&&e.productAreas[0].itemArea&&e.productAreas[0].itemArea.productItems&&e.productAreas[0].itemArea.productItems.length>0&&n.moduleView(h.data.lxBid.moduleMVBid)})),h.data.filters&&h.data.filters.length>0&&n.moduleView(h.data.lxBid.tabMVBid)}}));case 12:case"end":return t.stop()}}),a)})))()},getSceneCode:function(e){this.sceneCode=e},getProductInfo:function(){var e=this;return a(t().mark((function a(){var n,d,u,h,f,g,m,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(e.data.filterProducts&&e.data.filterProducts.length>0)){t.next=14;break}if(n=e.data.activeSubTab||e.data.activeTab,d=e,u=!1,e.data.filterProducts.forEach((function(e){u||e.filterBtnId!==n&&d.data.filters||(d.updateShelfListData(e),u=!0)})),u){t.next=14;break}return t.next=8,c.getCityInfo();case 8:h=t.sent,f=h.id||10,g=h.lng,m=h.lat,p={shopuuid:"",shopid:d.data.shopId,cityid:f,platform:l,lng:g,lat:m,sceneCode:d.data.sceneCode,filterbtnid:n,extra:"",token:s.globalData.token||"",uuid:s.globalData.uuid||o.getStorageSync("uuid")||""},i.requestSdk.wxRequest({url:r.host+b,data:p}).then((function(e){if(200===e.data.code&&e.data.msg){var t=d.handleShelfProducts([e.data.msg]),a=t[0],r=d.data.filterProducts.concat(t);d.setData({filterProducts:r}),d.updateShelfListData(a)}}));case 14:case"end":return t.stop()}}),a)})))()},changeTab:function(e){var t=e.currentTarget.dataset.tab;if(t){var a=(this.data.ocean?this.data.ocean.filterBar:{})||{},i=this.getCommonMgeInfo(a,this.mergeLabStringToJsonObj(a.labs,t.labs)).clickMgeInfo;i&&n.moduleClick(i.bid||"",i.labs||{},{cid:r.cid,category:i.category||r.category}),this.setData({activeTab:t.filterBtnId,subFilters:t.children,activeSubTab:t.children&&t.children.length>0&&t.children[0].filterBtnId,isFolded:!0}),this.getProductInfo()}},changeSubTab:function(e){var t=e.currentTarget.dataset.tab,a=(this.data.ocean?this.data.ocean.childrenFilterBar:{})||{},i=this.getCommonMgeInfo(a,this.mergeLabStringToJsonObj(a.labs,t.labs)).clickMgeInfo;i&&n.moduleClick(i.bid||"",i.labs||{},{cid:r.cid,category:i.category||r.category}),this.setData({activeSubTab:t.filterBtnId}),this.getProductInfo()},goDetail:function(t){var a=t.currentTarget.dataset.tab,i=(this.data.ocean?this.data.ocean.productItem:{})||{},o=this.getCommonMgeInfo(i,this.mergeLabStringToJsonObj(i.labs,a.labs)).clickMgeInfo;o&&(n.moduleClick(o.bid||"",e(e({},o.labs),{},{status:this.data.hasNotClickedStatus})||{},{cid:r.cid,category:o.category||r.category}),this.setData({hasNotClickedStatus:0})),d.navigateTo({url:a.jumpUrl})},goJump:function(e){var t=this,a=e.currentTarget.dataset.moreInfo,i=(this.data.ocean?this.data.ocean.more:{})||{},s=t.getCommonMgeInfo(i,t.mergeLabStringToJsonObj(i.labs,{})).clickMgeInfo;s&&n.moduleClick(s.bid||"",s.labs||{},{cid:r.cid,category:s.category||r.category}),a&&a.jumpUrl&&a.jumpUrl.length>0?d.navigateTo({url:t.data.moreInfo.jumpUrl}):(t.setData({isFolded:!t.data.isFolded}),o.nextTick((function(){t.observe()})))},observeTab:function(){var e=this,t=this,a=this.data.ocean,i=this.data.firstTabObserver,s=this.data.subTabObserver;i&&i.disconnect(),s&&s.disconnect(),this.data.firstTabObserver=o.createIntersectionObserver(this,{observeAll:!0}),this.data.subTabObserver=o.createIntersectionObserver(this,{observeAll:!0});var c=(a?a.filterBar:{})||{},d=(a?a.childrenFilterBar:{})||{};this.data.firstTabObserver.relativeToViewport().observe(".filters-item",(function(a){var i=a.dataset.tab;if(a.intersectionRatio>=0&&!e.data.lxRecord["firstTab"+i.filterBtnId]){var o=t.getCommonMgeInfo(c,t.mergeLabStringToJsonObj(c.labs,i.labs)).viewMgeInfo;if(!o)return;n.moduleView(o.bid||"",o.labs||{},{cid:r.cid,category:o.category||r.category}),t.data.lxRecord["firstTab"+i.filterBtnId]=!0}})),this.data.subTabObserver.relativeToViewport().observe(".filters-sub-item",(function(a){var i=a.dataset.tab;if(a.intersectionRatio>=0&&!e.data.lxRecord["secondTab"+i.filterBtnId]){var o=t.getCommonMgeInfo(d,t.mergeLabStringToJsonObj(d.labs,i.labs)).viewMgeInfo;if(!o)return;n.moduleView(o.bid||"",o.labs||{},{cid:r.cid,category:o.category||r.category}),t.data.lxRecord["secondTab"+i.filterBtnId]=!0}}))},observeWhole:function(){var e=this,t=this,a=this.data.wholeObserver;a&&(a.disconnect(),a=o.createIntersectionObserver(this,{observeAll:!0}).relativeToViewport(),this.data.wholeObserver=a),this.data.wholeObserver=o.createIntersectionObserver(this,{observeAll:!0});var i=t.data.ocean;this.data.wholeObserver.relativeToViewport().observe(".deal-shelf-container",(function(a){if(a.intersectionRatio>=0&&!e.data.lxRecord.wholeShelf){var o=(i?i.wholeShelf:{})||{},s=t.getCommonMgeInfo(o,t.mergeLabStringToJsonObj(o.labs,{})).viewMgeInfo;if(!s)return;n.moduleView(s.bid||"",s.labs||{},{cid:r.cid,category:s.category||r.category}),t.data.lxRecord.wholeShelf=!0}}))},observeProductArea:function(){var t=this,a=this,i=this.data.ocean,s=(i?i.productItem:{})||{},c=this.data.productAreaObserver;c&&c.disconnect(),this.data.productAreaObserver=o.createIntersectionObserver(this,{observeAll:!0}),this.data.productAreaObserver.relativeToViewport().observe(".shelf-list-item",(function(i){var o=i.dataset.tab,c=a.data.currentFilterBtnId+"productList"+o.itemId,d=i.dataset.index;if(i.intersectionRatio>=0&&!t.data.lxRecord[c]){var l=a.getCommonMgeInfo(s,a.mergeLabStringToJsonObj(s.labs,o.labs)).viewMgeInfo;if(!l)return;n.moduleView(l.bid||"",e(e({},l.labs),{},{status:d<t.data.showNum?1:0})||{},{cid:r.cid,category:l.category||r.category}),a.data.lxRecord[c]=!0}}))},observeMoreArea:function(){var e=this,t=this,a=this.data.ocean,i=(a?a.more:{})||{},s=this.data.moreAreaObserver;s&&s.disconnect(),this.data.moreAreaObserver=o.createIntersectionObserver(this,{observeAll:!0}),this.data.moreAreaObserver.relativeToViewport().observe(".deal-shelf-bottom",(function(a){var o=e.data.currentFilterBtnId||-1;if(a.intersectionRatio>=0&&!t.data.lxRecord["more"+o]){var s=t.getCommonMgeInfo(i,t.mergeLabStringToJsonObj(i.labs,{})).viewMgeInfo;if(!s)return;n.moduleView(s.bid||"",s.labs||{},{cid:r.cid,category:s.category||r.category}),t.data.lxRecord["more"+o]=!0}}))},observe:function(){this.unobserve(),this.observeMoreArea(),this.observeProductArea(),this.observeTab(),this.observeWhole()},unobserve:function(){this.data.firstTabObserver&&this.data.firstTabObserver.disconnect(),this.data.subTabObserver&&this.data.subTabObserver.disconnect(),this.data.wholeObserver&&this.data.wholeObserver.disconnect(),this.data.productAreaObserver&&this.data.productAreaObserver.disconnect(),this.moreAreaObserver&&this.data.productAreaObserver.disconnect()},mergeLabStringToJsonObj:function(t,a){var r={};try{r=JSON.parse(t)||{}}catch(e){}var i={};try{i=JSON.parse(a)||{}}catch(e){}return e(e({},r),i)},getCommonMgeInfo:function(t,a){if(!t)return{viewMgeInfo:void 0,clickMgeInfo:void 0};var r=t.abtest&&t.abtest.length>0?t.abtest:void 0;return{viewMgeInfo:t.bidView&&t.bidView.length>0?{bid:t.bidView,category:t.category||"",labs:e({abtest:r},a)}:void 0,clickMgeInfo:t.bidClick&&t.bidClick.length>0?{bid:t.bidClick,category:t.category||"",labs:e({abtest:r},a)}:void 0}}},lifetimes:{detached:function(){this.unobserve()},ready:function(){var e=this;setTimeout((function(){e.observe()}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/deal-shelf/index.js'});require("shopping/components/deal-shelf/index.js");$gwx24_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[2,'&&'],[[7],[3,'mallnavi']],[[2,'>'],[[6],[[7],[3,'mallnavi']],[3,'length']],[1,0]]])
Z([3,'_div data-version nav-container'])
Z([a,[3,'margin: '],[[6],[[7],[3,'moduleConfig']],[3,'margin']]])
Z([3,'tabs-wrap'])
Z([[7],[3,'scrollOffset']])
Z([[6],[[7],[3,'mallnavi']],[[7],[3,'active']]])
Z([3,'index'])
Z([3,'shop'])
Z([[7],[3,'navipoi']])
Z(z[6])
Z([[2,'!'],[[2,'!'],[[7],[3,'shop']]]])
Z([3,'openShop'])
Z([3,'_div data-version shop-item'])
Z([[7],[3,'$k']])
Z([[6],[[7],[3,'shop']],[3,'jumpUrl']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'shop']],[3,'logo']])
Z([3,'_div data-version shop-title mb-flexbox mb-flex-justify-space-between'])
Z([[6],[[7],[3,'shop']],[3,'subtitle']])
Z([[6],[[7],[3,'shop']],[3,'floor']])
Z([[2,'!'],[[2,'!'],[[7],[3,'urlTitle']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_4=true;
var x=['./shopping/components/mall-poi-nav/mall-poi-nav.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_4_1()
var oFD=_v()
_(r,oFD)
if(_oz(z,0,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cJD=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'class',3,'scrollLeft',1],[],e,s,gg)
_(xGD,cJD)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,5,e,s,gg)){oHD.wxVkey=1
}
var hKD=_v()
_(xGD,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_v()
_(lOD,tQD)
if(_oz(z,10,oND,cMD,gg)){tQD.wxVkey=1
var eRD=_mz(z,'view',['bindtap',11,'class',1,'data-comkey',2,'data-url',3,'key',4],[],oND,cMD,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,16,oND,cMD,gg)){bSD.wxVkey=1
}
var oTD=_n('view')
_rz(z,oTD,'class',17,oND,cMD,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,18,oND,cMD,gg)){xUD.wxVkey=1
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,19,oND,cMD,gg)){oVD.wxVkey=1
}
xUD.wxXCkey=1
oVD.wxXCkey=1
_(eRD,oTD)
bSD.wxXCkey=1
_(tQD,eRD)
}
tQD.wxXCkey=1
return lOD
}
hKD.wxXCkey=2
_2z(z,8,oLD,e,s,gg,hKD,'shop','index','index')
var fID=_v()
_(xGD,fID)
if(_oz(z,20,e,s,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-poi-nav/mall-poi-nav.wxml'] = [$gwx24_XC_4, './shopping/components/mall-poi-nav/mall-poi-nav.wxml'];else __wxAppCode__['shopping/components/mall-poi-nav/mall-poi-nav.wxml'] = $gwx24_XC_4( './shopping/components/mall-poi-nav/mall-poi-nav.wxml' );
	;__wxRoute = "shopping/components/mall-poi-nav/mall-poi-nav";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/mall-poi-nav/mall-poi-nav.js";define("shopping/components/mall-poi-nav/mall-poi-nav.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/request.js"),a=require("../../utils/util.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0});Component({properties:{moduleConfig:{type:Object},shopOptions:{type:Object,observer:"_shopOptionsChange"},query:{type:Object}},data:{active:0,expandMore:!1,tagMore:!1,activeWidth:10},methods:{_shopOptionsChange:function(e){var i=this,n=e&&e.poiId;n&&(0,t.mtRequest)({url:"".concat(t.MAPIhost,"/shopping/mallnavilist"),data:{shopid:n,shopIdL:n,cityid:1,miniprogram:1,utm_source:"shopping-mall",token:getApp().globalData.token?getApp().globalData.token:""}}).then((function(t){if(t&&t.data&&200==t.data.code&&t.data.msg){var e=t.data;i.setData({mallnavi:e.msg.list,active:e.msg.initialIndex,urlTitle:e.msg.list[e.msg.initialIndex].urlTitle||"",listUrl:e.msg.list[e.msg.initialIndex].listUrl||""},(function(){i.comHeight(),i.getNavipoiData(e.msg.initialIndex),i.createSelectorQuery().select(".nav-icon-0").boundingClientRect((function(t){t&&i.setData({activeLeft:t.left,activeWidth:t.width})})).exec()}))}else t&&t.data&&401===t.data.code?(0,a.reLogin)(n):console.log("商场nav标签信息有误")})).catch((function(t){console.log("商场nav标签信息err:",t)}))},selectTag:function(t){var a=t.currentTarget.dataset.active,e=t.currentTarget.dataset.eventid,i=this.data.mallnavi;i[a].initialIndex=e,this.getNavipoiData(a,e),this.setData({mallnavi:i,urlTitle:this.data.mallnavi[a].tagList[e].urlTitle||"",listUrl:this.data.mallnavi[a].tagList[e].listUrl||""})},comHeight:function(){var t=this;this.createSelectorQuery().select("#tag").boundingClientRect((function(a){a&&t.setData({maxHeight:t.data.expandMore?"".concat(2*(a.height+5),"rpx"):"160rpx",tagMore:a.height>90})})).exec()},openShopList:function(t){var a=t.currentTarget.dataset.jumpUrl;e.navigateTo({url:a})},openShop:function(t){e.navigateTo({url:t.currentTarget.dataset.url})},onExpandMore:function(){var t=this;this.setData({expandMore:!this.data.expandMore}),this.createSelectorQuery().select("#tag").boundingClientRect((function(a){t.setData({maxHeight:t.data.expandMore?"".concat(2*(a.height+5),"rpx"):"160rpx"})})).exec()},handleClickIcon:function(t){var a=this,e=t.currentTarget.dataset.eventid;if(e===this.active)return!1;this.createSelectorQuery().selectAll(".nav-icon-0,.nav-icon-".concat(e)).fields({size:!0,rect:!0,scrollOffset:!0,properties:["scrollX","scrollY"]},(function(t){var i=t[0].left,n=t[0].width;t.length>1&&(i=t[1].left-t[0].left,n=t[1].width);var o=e>1?i:0;a.setData({active:e,activeLeft:i,activeWidth:n,scrollOffset:o,navipoi:a.data.mallnavi[e],urlTitle:a.data.mallnavi[e].urlTitle,listUrl:a.data.mallnavi[e].listUrl||""},(function(){a.getNavipoiData(e),a.comHeight()}))})).exec()},getNavipoiData:function(i){var n=this,o={version:"9.0.0",miniprogram:1,utm_source:"shopping-mall",shopid:this.data.shopOptions.poiId,shopIdL:this.data.shopOptions.poiId,cityid:1,cateid:this.data.mallnavi[i]?this.data.mallnavi[i].cateId:"",token:getApp().globalData.token?getApp().globalData.token:""},s=this.data.mallnavi[i];s.tagList.length>0&&(o.tag=s.tagList[s.initialIndex].name,o.type=s.tagList[s.initialIndex].type),(0,t.mtRequest)({url:"".concat(t.MAPIhost,"/shopping/navipoilist"),data:o}).then((function(t){t&&t.data&&200==t.data.code?(t=t.data).msg?(t.msg.list.forEach((function(t){t.floor&&(t.floor=JSON.parse(t.floor)),t.subtitle&&(t.subtitle=JSON.parse(t.subtitle))})),n.setData({navipoi:t.msg.list})):(e.showToast({title:"没有数据~",icon:"none"}),n.setData({navipoi:[]})):t&&t.data&&401===t.data.code?(0,a.reLogin)(n.data.shopOptions.poiId):(console.log("商场nav商户信息有误"),e.showToast({title:"服务器开小差了~",icon:"none"}))})).catch((function(t){console.log("商场nav商户信息err:",t)}))}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/mall-poi-nav/mall-poi-nav.js'});require("shopping/components/mall-poi-nav/mall-poi-nav.js");$gwx24_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([a,[3,'price-container '],[[2,'?:'],[[7],[3,'multiple']],[1,'multiple'],[1,'']]])
Z([[6],[[7],[3,'discount']],[3,'discountPrice']])
Z([[7],[3,'showDollar']])
Z([[6],[[7],[3,'discount']],[3,'originalPrice']])
Z(z[2])
Z([[6],[[7],[3,'discount']],[3,'discountRate']])
Z([[2,'==='],[[6],[[7],[3,'discount']],[3,'type']],[1,7]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_5=true;
var x=['./shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_5_1()
var cXD=_n('view')
_rz(z,cXD,'class',0,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,1,e,s,gg)){hYD.wxVkey=1
var l3D=_v()
_(hYD,l3D)
if(_oz(z,2,e,s,gg)){l3D.wxVkey=1
}
l3D.wxXCkey=1
}
var oZD=_v()
_(cXD,oZD)
if(_oz(z,3,e,s,gg)){oZD.wxVkey=1
var a4D=_v()
_(oZD,a4D)
if(_oz(z,4,e,s,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
}
var c1D=_v()
_(cXD,c1D)
if(_oz(z,5,e,s,gg)){c1D.wxVkey=1
}
var o2D=_v()
_(cXD,o2D)
if(_oz(z,6,e,s,gg)){o2D.wxVkey=1
}
hYD.wxXCkey=1
oZD.wxXCkey=1
c1D.wxXCkey=1
o2D.wxXCkey=1
_(r,cXD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.wxml'] = [$gwx24_XC_5, './shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.wxml'];else __wxAppCode__['shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.wxml'] = $gwx24_XC_5( './shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.wxml' );
	;__wxRoute = "shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.js";define("shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{multiple:{type:Boolean,value:!1},discount:{type:Object,value:{}}},data:{showDollar:!1},ready:function(){var t=this.data.discount.discountPrice;this.setData({showDollar:!Number.isNaN(Number(t))})},methods:{}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.js'});require("shopping/components/mall-sales/components/mall-sales-item-discount/mall-sales-item-discount.js");$gwx24_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'goToUrl'])
Z([a,[3,'image-container '],[[2,'?:'],[[7],[3,'multiple']],[1,'multiple'],[1,'']]])
Z([[6],[[7],[3,'discount']],[3,'jumpUrl']])
Z([[2,'==='],[[6],[[7],[3,'discount']],[3,'type']],[1,7]])
Z([a,[3,'coupon-list '],z[1][2]])
Z([3,'idx'])
Z([[7],[3,'picList']])
Z([[7],[3,'index']])
Z([a,[3,'coupon-image borderRadius-'],[[7],[3,'idx']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'picList']],[3,'length']],[1,3]],[1,'two'],[1,'']]])
Z([[2,'+'],[[7],[3,'item']],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'picList']],[3,'length']],[1,3]],[[2,'==='],[[7],[3,'idx']],[1,2]]],[[2,'?:'],[[7],[3,'multiple']],[1,'@162h_456w_1e_1c'],[1,'@180h_360w_1e_1c']],[[2,'?:'],[[7],[3,'multiple']],[1,'@162h_228w_1e_1c'],[1,'@180h_180w_1e_1c']]]])
Z([[7],[3,'multiple']])
Z([3,'image'])
Z([[2,'+'],[[6],[[7],[3,'discount']],[3,'discountPic']],[[2,'?:'],[[7],[3,'multiple']],[1,'@324h_456w_1e_1c'],[1,'@180h_180w_1e_1c']]])
Z([[2,'==='],[[6],[[7],[3,'discount']],[3,'type']],[1,1]])
Z([3,'sk-tag-container'])
Z([a,[3,'icon-sk '],[[2,'?:'],[[2,'||'],[[7],[3,'on']],[[7],[3,'onsale']]],[1,'icon-sk-on'],[1,'icon-sk-off']]])
Z(z[10])
Z([[7],[3,'showCountDown']])
Z(z[5])
Z([[7],[3,'countDownDownList']])
Z([3,'*this'])
Z([[2,'!=='],[[7],[3,'idx']],[1,2]])
Z([[6],[[7],[3,'discount']],[3,'tagRight']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_6=true;
var x=['./shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_6_1()
var e6D=_mz(z,'view',['bindtap',0,'class',1,'data-url',1],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,3,e,s,gg)){b7D.wxVkey=1
var o8D=_n('view')
_rz(z,o8D,'class',4,e,s,gg)
var o0D=_v()
_(o8D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_mz(z,'image',['class',8,'src',1],[],hCE,cBE,gg)
_(oDE,oFE)
return oDE
}
o0D.wxXCkey=4
_2z(z,6,fAE,e,s,gg,o0D,'item','idx','{{ index }}')
var x9D=_v()
_(o8D,x9D)
if(_oz(z,10,e,s,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
_(b7D,o8D)
}
else{b7D.wxVkey=2
var aHE=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(b7D,aHE)
var lGE=_v()
_(b7D,lGE)
if(_oz(z,13,e,s,gg)){lGE.wxVkey=1
var tIE=_n('view')
_rz(z,tIE,'class',14,e,s,gg)
var bKE=_n('image')
_rz(z,bKE,'class',15,e,s,gg)
_(tIE,bKE)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,16,e,s,gg)){eJE.wxVkey=1
var oLE=_v()
_(eJE,oLE)
if(_oz(z,17,e,s,gg)){oLE.wxVkey=1
var xME=_v()
_(oLE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_v()
_(hQE,cSE)
if(_oz(z,21,cPE,fOE,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
return hQE
}
xME.wxXCkey=2
_2z(z,19,oNE,e,s,gg,xME,'item','idx','*this')
}
else{oLE.wxVkey=2
}
oLE.wxXCkey=1
}
else{eJE.wxVkey=2
}
eJE.wxXCkey=1
_(lGE,tIE)
}
else{lGE.wxVkey=2
var oTE=_v()
_(lGE,oTE)
if(_oz(z,22,e,s,gg)){oTE.wxVkey=1
}
oTE.wxXCkey=1
}
lGE.wxXCkey=1
lGE.wxXCkey=3
}
b7D.wxXCkey=1
b7D.wxXCkey=3
b7D.wxXCkey=3
_(r,e6D)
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.wxml'] = [$gwx24_XC_6, './shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.wxml'];else __wxAppCode__['shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.wxml'] = $gwx24_XC_6( './shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.wxml' );
	;__wxRoute = "shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.js";define("shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),e=getApp().lx;Component({properties:{multiple:{type:Boolean,value:!1},on:{type:Boolean,value:!1},discount:{type:Object,value:{}},idx:{type:Number,value:0}},data:{startTime:0,endTime:0,five_minutes:3e5,advancedTime:0,rightTagTxt:"",showCountDown:!1,countDownDownList:[],onsale:!1,picList:[]},attached:function(){var t=this,i=this.data.discount,a=i.startTime,n=i.endTime,s=i.seckillDealDetail,o=i.type,r=i.discountId,d=i.groupDiscountDetail;if(1===o)this.setData({startTime:a?new Date(a).getTime():0,endTime:n?new Date(n).getTime():0,advancedTime:s&&s.countDown?1e3*s.countDown:this.data.five_minutes},(function(){t.setDiscountTime()}));else if(7===o){var u=(d||{}).groupDealPics,h=void 0===u?[]:u;this.setData({picList:h||[]})}e.moduleView("b_shopping_9o3361y5_mv",{deal_id:r,type:o,index:this.data.idx})},detached:function(){this.timer&&clearInterval(this.timer)},methods:{setDiscountTime:function(){var t=Date.now();if(t>=this.data.endTime)this.timer&&clearInterval(this.timer),this.setData({showCountDown:!1}),t-this.data.endTime<1e3&&this.setData({rightTagTxt:"已结束"});else if(t<this.data.startTime){var e=this.data.startTime-t;if(e>this.data.advancedTime)this.setData({rightTagTxt:this.getRightTagTxt(this.data.startTime),showCountDown:!1});else{var i=this.calcTime(e);this.setData({countDownDownList:i,showCountDown:!0})}this.startCountdown()}else{var a=this.data.endTime-t,n=this.calcTime(a);this.setData({countDownDownList:n,showCountDown:!0,onsale:!0}),this.startCountdown()}},startCountdown:function(){var t=this;this.timer&&clearInterval(this.timer),this.timer=setInterval((function(){t.setDiscountTime()}),1e3)},calcTime:function(t){var e=t/1e3,i=parseInt(e/3600),a=parseInt((e-3600*i)/60),n=parseInt(e-(3600*i+60*a));return[this.fmtTime(i),this.fmtTime(a),this.fmtTime(n)]},fmtTime:function(t){return("0"+t).substr(-2)},getRightTagTxt:function(t){var e=Date.now();if((new Date).getDate()===new Date(t).getDate())return"即将开抢";var i=Math.ceil((t-e)/864e5);return"".concat(i,"天后抢")},goToUrl:function(i){if(this.data.multiple){var a=this.data.discount,n=a.discountId,s=a.type;e.moduleClick("b_shopping_9o3361y5_mc",{deal_id:n,type:s,index:this.data.idx})}t.navigateTo({url:i.currentTarget.dataset.url})}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.js'});require("shopping/components/mall-sales/components/mall-sales-item-image/mall-sales-item-image.js");$gwx24_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'goToUrl'])
Z([3,'sales-container'])
Z([[6],[[7],[3,'discount']],[3,'jumpUrl']])
Z([[7],[3,'discount']])
Z([[7],[3,'idx']])
Z([[2,'||'],[[2,'==='],[[7],[3,'timeStatus']],[1,3]],[[2,'==='],[[7],[3,'timeStatus']],[1,4]]])
Z([3,'content-container'])
Z([[2,'==='],[[6],[[7],[3,'discount']],[3,'type']],[1,1]])
Z([3,'time-container'])
Z([[2,'||'],[[2,'==='],[[7],[3,'timeStatus']],[1,2]],[[2,'==='],[[7],[3,'timeStatus']],[1,3]]])
Z([3,'idx'])
Z([[7],[3,'countDownDownList']])
Z([3,'*this'])
Z([[2,'!=='],[[7],[3,'idx']],[1,2]])
Z(z[3])
Z(z[3])
Z([[6],[[7],[3,'discount']],[3,'soldNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_7=true;
var x=['./shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_7_1()
var aVE=_mz(z,'view',['bindtap',0,'class',1,'data-url',1],[],e,s,gg)
var tWE=_mz(z,'mall-sales-item-image',['discount',3,'idx',1,'on',2],[],e,s,gg)
_(aVE,tWE)
var eXE=_n('view')
_rz(z,eXE,'class',6,e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,7,e,s,gg)){bYE.wxVkey=1
var oZE=_n('view')
_rz(z,oZE,'class',8,e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,9,e,s,gg)){x1E.wxVkey=1
var o2E=_v()
_(x1E,o2E)
var f3E=function(h5E,c4E,o6E,gg){
var o8E=_v()
_(o6E,o8E)
if(_oz(z,13,h5E,c4E,gg)){o8E.wxVkey=1
}
o8E.wxXCkey=1
return o6E
}
o2E.wxXCkey=2
_2z(z,11,f3E,e,s,gg,o2E,'item','idx','*this')
}
else{x1E.wxVkey=2
}
x1E.wxXCkey=1
_(bYE,oZE)
var l9E=_n('mall-sales-item-discount')
_rz(z,l9E,'discount',14,e,s,gg)
_(bYE,l9E)
}
else{bYE.wxVkey=2
var tAF=_n('mall-sales-item-discount')
_rz(z,tAF,'discount',15,e,s,gg)
_(bYE,tAF)
var a0E=_v()
_(bYE,a0E)
if(_oz(z,16,e,s,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
}
bYE.wxXCkey=1
bYE.wxXCkey=3
bYE.wxXCkey=3
_(aVE,eXE)
_(r,aVE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.wxml'] = [$gwx24_XC_7, './shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.wxml'];else __wxAppCode__['shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.wxml'] = $gwx24_XC_7( './shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.wxml' );
	;__wxRoute = "shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.js";define("shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),e=getApp().lx;Component({properties:{multiple:{type:Boolean,value:!1},needPadding:{type:Boolean,value:!1},discount:{type:Object,value:{}},idx:{type:Number,value:0}},data:{startTime:0,endTime:0,startTimetxt:"",endTimetxt:"",five_minutes:3e5,advancedTime:0,timeStatus:0,timeTxt:"",btnTxt:"",countDownDownList:[]},attached:function(){var t=this,i=this.data.discount,a=i.startTime,n=i.endTime,s=i.seckillDealDetail,m=i.type,o=i.button,r=i.discountId,d=i.dealSoldStatus,T=a?new Date(a).getTime():0,c=n?new Date(n).getTime():0;1===m?this.setData({btnTxt:o,startTime:T,endTime:c,advancedTime:s&&s.countDown?1e3*s.countDown:this.data.five_minutes},(function(){t.setDiscountTime()})):this.setData({startTimetxt:this.getYYMMDDTimeTxt(T),endTimetxt:this.getYYMMDDTimeTxt(c),btnTxt:o,timeStatus:2===m&&2!==d?4:0}),e.moduleView("b_shopping_9o3361y5_mv",{deal_id:r,type:m,index:this.data.idx})},detached:function(){this.timer&&clearInterval(this.timer)},methods:{setDiscountTime:function(){var t=Date.now();if(t>=this.data.endTime)this.timer&&clearInterval(this.timer),this.setData({timeStatus:4,timeTxt:"本场秒杀已结束",btnTxt:"已结束"}),t-this.data.endTime<1e3&&this.setData({btnTxt:"已结束"});else if(t<this.data.startTime){var e=this.data.startTime-t;if(e>this.data.advancedTime)this.setData({timeStatus:1,timeTxt:this.getStartTimeTxt(this.data.startTime),btnTxt:"即将开始"});else{var i=this.calcTime(e);this.setData({timeStatus:2,timeTxt:"距开抢",btnTxt:"即将开始",countDownDownList:i})}this.startCountdown()}else{t-this.data.startTime<1e3&&this.setData({btnTxt:"秒杀"});var a=this.data.endTime-t,n=this.calcTime(a);this.setData({countDownDownList:n,timeStatus:3,timeTxt:"距结束"}),this.startCountdown()}},startCountdown:function(){var t=this;this.timer&&clearInterval(this.timer),this.timer=setInterval((function(){t.setDiscountTime()}),1e3)},calcTime:function(t){var e=t/1e3,i=parseInt(e/3600),a=parseInt((e-3600*i)/60),n=parseInt(e-(3600*i+60*a));return[this.fmtTime(i),this.fmtTime(a),this.fmtTime(n)]},fmtTime:function(t){return("0"+t).substr(-2)},getStartTimeTxt:function(t){var e=new Date(t),i=e.getMonth()+1,a=e.getDate(),n=e.getHours(),s=e.getMinutes();return"".concat(this.fmtTime(i),"月").concat(this.fmtTime(a),"日 ").concat(this.fmtTime(n),":").concat(this.fmtTime(s)," 开抢")},getYYMMDDTimeTxt:function(t){var e=new Date(t),i=e.getFullYear(),a=e.getMonth()+1,n=e.getDate();return"".concat(i,".").concat(a,".").concat(n)},goToUrl:function(i){var a=this.data.discount,n=a.type,s=a.discountId;t.navigateTo({url:i.currentTarget.dataset.url}),e.moduleClick("b_shopping_9o3361y5_mc",{deal_id:s,type:n,index:this.data.idx})}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.js'});require("shopping/components/mall-sales/components/mall-sales-single-item/mall-sales-single-item.js");$gwx24_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'showModule']])
Z([3,'mall-sales-container'])
Z([3,'goToUrl'])
Z([3,'headline-container'])
Z([[7],[3,'moreJumpUrl']])
Z([[7],[3,'showMore']])
Z([[2,'<'],[[6],[[7],[3,'discountList']],[3,'length']],[1,3]])
Z([3,'idx'])
Z([[7],[3,'discountList']])
Z([[7],[3,'discountId']])
Z([[7],[3,'item']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'sales-item-container'])
Z(z[10])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'item']],[3,'shopName']])
Z([3,'poi-image'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_8=true;
var x=['./shopping/components/mall-sales/mall-sales.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_8_1()
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
var oDF=_n('view')
_rz(z,oDF,'class',1,e,s,gg)
var oFF=_mz(z,'view',['bindtap',2,'class',1,'data-url',2],[],e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,5,e,s,gg)){fGF.wxVkey=1
}
fGF.wxXCkey=1
_(oDF,oFF)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,6,e,s,gg)){xEF.wxVkey=1
var cHF=_v()
_(xEF,cHF)
var hIF=function(cKF,oJF,oLF,gg){
var aNF=_n('mall-sales-single-item')
_rz(z,aNF,'discount',10,cKF,oJF,gg)
_(oLF,aNF)
return oLF
}
cHF.wxXCkey=4
_2z(z,8,hIF,e,s,gg,cHF,'item','idx','{{ discountId }}')
}
else{xEF.wxVkey=2
var tOF=_v()
_(xEF,tOF)
var ePF=function(oRF,bQF,xSF,gg){
var fUF=_n('view')
_rz(z,fUF,'class',14,oRF,bQF,gg)
var hWF=_mz(z,'mall-sales-item-image',['multiple',-1,'discount',15,'idx',1],[],oRF,bQF,gg)
_(fUF,hWF)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,17,oRF,bQF,gg)){cVF.wxVkey=1
var oXF=_n('image')
_rz(z,oXF,'class',18,oRF,bQF,gg)
_(cVF,oXF)
}
var cYF=_mz(z,'mall-sales-item-discount',['multiple',-1,'discount',19],[],oRF,bQF,gg)
_(fUF,cYF)
cVF.wxXCkey=1
cVF.wxXCkey=3
_(xSF,fUF)
return xSF
}
tOF.wxXCkey=4
_2z(z,12,ePF,e,s,gg,tOF,'item','idx','{{ discountId }}')
}
xEF.wxXCkey=1
xEF.wxXCkey=3
xEF.wxXCkey=3
_(bCF,oDF)
}
bCF.wxXCkey=1
bCF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-sales/mall-sales.wxml'] = [$gwx24_XC_8, './shopping/components/mall-sales/mall-sales.wxml'];else __wxAppCode__['shopping/components/mall-sales/mall-sales.wxml'] = $gwx24_XC_8( './shopping/components/mall-sales/mall-sales.wxml' );
	;__wxRoute = "shopping/components/mall-sales/mall-sales";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/mall-sales/mall-sales.js";define("shopping/components/mall-sales/mall-sales.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../utils/request.js"),t=require("../../utils/util.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),i=getApp(),s=i.lx,a="/shopping/getMallPoiDiscount";Component({properties:{shopOptions:{type:Object,observer:"_shopOptionsChange"},moduleConfig:{type:Object}},data:{poiId:"",showModule:!1,discountList:[]},ready:function(){},methods:{_shopOptionsChange:function(o){var t=o&&o.poiId,e=i.globalData.cityId||0;this.getSalesInfo(t,e)},getSalesInfo:function(e,i){var n=this;if(e){var p={mtShopId:e,mtShopIdL:e,cityId:i,token:getApp().globalData.token?getApp().globalData.token:""};(0,o.mtRequest)({url:o.MAPIhost+a,data:p}).then((function(o){if(o&&o.data&&200===o.data.code&&o.data.msg){var i=o.data.msg||{},a=i.discountList,p=i.moreJumpUrl,r=i.moreText,u=i.showMore;a&&a.length&&(n.setData({poiId:e,showModule:!0,discountList:a,moreJumpUrl:p,moreText:r,showMore:u}),s.moduleView("b_shopping_haegv5y6_mv",{poi_id:e,shopuuid:"",custom:{count:a.length}}),u&&s.moduleView("b_shopping_i54nh1mh_mv",{poi_id:e,shopuuid:"",custom:{count:3}}))}else o&&o.data&&401===o.data.code?(0,t.reLogin)(e):console.error("商场优惠模块信息错误")})).catch((function(o){console.error("商场优惠模块 error : ",o)}))}},goToUrl:function(o){this.data.showMore&&s.moduleClick("b_shopping_i54nh1mh_mc",{poi_id:this.data.poiId,shopuuid:"",custom:{count:3}}),e.navigateTo({url:o.currentTarget.dataset.url})}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/mall-sales/mall-sales.js'});require("shopping/components/mall-sales/mall-sales.js");$gwx24_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'serviceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_9=true;
var x=['./shopping/components/mall-service-info/mall-service-info.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_9_1()
var l1F=_v()
_(r,l1F)
if(_oz(z,0,e,s,gg)){l1F.wxVkey=1
}
l1F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-service-info/mall-service-info.wxml'] = [$gwx24_XC_9, './shopping/components/mall-service-info/mall-service-info.wxml'];else __wxAppCode__['shopping/components/mall-service-info/mall-service-info.wxml'] = $gwx24_XC_9( './shopping/components/mall-service-info/mall-service-info.wxml' );
	;__wxRoute = "shopping/components/mall-service-info/mall-service-info";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/mall-service-info/mall-service-info.js";define("shopping/components/mall-service-info/mall-service-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/request.js"),t=require("../../utils/util.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0});Component({properties:{moduleConfig:{type:Object},shopOptions:{type:Object,observer:"_shopOptionsChange"},query:{type:Object}},methods:{_shopOptionsChange:function(o){var a=this,n=o&&o.poiId;n&&(0,e.mtRequest)({url:"".concat(e.MAPIhost,"/shopping/getMallServiceInfo"),data:{mallid:n,mallIdL:n,token:getApp().globalData.token?getApp().globalData.token:""}}).then((function(e){if(e&&e.data&&200===e.data.code){var o=e.data.msg;o?a.setData({serviceInfo:o}):console.log("服务信息为空！")}else e&&e.data&&401===e.data.code&&(0,t.reLogin)(n)})).catch((function(e){console.log("服务信息err:",e)}))},tapInfoItem:function(e){var t="/index/pages/h5/h5?weburl=".concat(encodeURIComponent(e.currentTarget.dataset.url));o.navigateTo({url:t})}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/mall-service-info/mall-service-info.js'});require("shopping/components/mall-service-info/mall-service-info.js");$gwx24_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'showModule']])
Z([3,'activeInfo'])
Z([a,[3,'margin: '],[[6],[[7],[3,'moduleConfig']],[3,'margin']]])
Z([[7],[3,'mallData']])
Z([[7],[3,'index']])
Z([3,'activeItemTap'])
Z([a,[3,'activeItem '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'index']],[1,2]],[[7],[3,'showClose']]],[1,'Hide'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'activityUrl']])
Z([3,'item-body'])
Z([3,'pic-wrap'])
Z([3,'activePic lazy-img'])
Z([1,true])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'activityPic']])
Z([3,'activeTagPic'])
Z([[6],[[7],[3,'item']],[3,'activityTagPic']])
Z([3,'activeRightPanel'])
Z([[6],[[7],[3,'item']],[3,'activeTime']])
Z([3,'activeSubtitle'])
Z([3,'price'])
Z([[6],[[7],[3,'item']],[3,'nowPrice']])
Z([[6],[[7],[3,'item']],[3,'marketPrice']])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'soldNum']],[[2,'!='],[[6],[[7],[3,'item']],[3,'soldNum']],[1,'0']]])
Z([[6],[[7],[3,'item']],[3,'tagInfoList']])
Z([[7],[3,'toMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_10=true;
var x=['./shopping/components/shop-mall-activity/shop-mall-activity.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_10_1()
var t3F=_v()
_(r,t3F)
if(_oz(z,0,e,s,gg)){t3F.wxVkey=1
var e4F=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o6F=_v()
_(e4F,o6F)
var x7F=function(f9F,o8F,c0F,gg){
var oBG=_mz(z,'view',['bindtap',5,'class',1,'data-url',2],[],f9F,o8F,gg)
var cCG=_n('view')
_rz(z,cCG,'class',8,f9F,o8F,gg)
var oDG=_n('view')
_rz(z,oDG,'class',9,f9F,o8F,gg)
var lEG=_mz(z,'image',['class',10,'lazyLoad',1,'mode',2,'src',3],[],f9F,o8F,gg)
_(oDG,lEG)
var aFG=_mz(z,'image',['class',14,'src',1],[],f9F,o8F,gg)
_(oDG,aFG)
_(cCG,oDG)
var tGG=_n('view')
_rz(z,tGG,'class',16,f9F,o8F,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,17,f9F,o8F,gg)){eHG.wxVkey=1
}
var oJG=_n('view')
_rz(z,oJG,'class',18,f9F,o8F,gg)
var oLG=_n('view')
_rz(z,oLG,'class',19,f9F,o8F,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,20,f9F,o8F,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,21,f9F,o8F,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(oLG,hOG)
if(_oz(z,22,f9F,o8F,gg)){hOG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
hOG.wxXCkey=1
_(oJG,oLG)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,23,f9F,o8F,gg)){xKG.wxVkey=1
}
xKG.wxXCkey=1
_(tGG,oJG)
var bIG=_v()
_(tGG,bIG)
if(_oz(z,24,f9F,o8F,gg)){bIG.wxVkey=1
}
eHG.wxXCkey=1
bIG.wxXCkey=1
_(cCG,tGG)
_(oBG,cCG)
_(c0F,oBG)
return c0F
}
o6F.wxXCkey=4
_2z(z,3,x7F,e,s,gg,o6F,'item','index','{{ index }}')
var b5F=_v()
_(e4F,b5F)
if(_oz(z,25,e,s,gg)){b5F.wxVkey=1
}
b5F.wxXCkey=1
_(t3F,e4F)
}
t3F.wxXCkey=1
t3F.wxXCkey=3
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/shop-mall-activity/shop-mall-activity.wxml'] = [$gwx24_XC_10, './shopping/components/shop-mall-activity/shop-mall-activity.wxml'];else __wxAppCode__['shopping/components/shop-mall-activity/shop-mall-activity.wxml'] = $gwx24_XC_10( './shopping/components/shop-mall-activity/shop-mall-activity.wxml' );
	;__wxRoute = "shopping/components/shop-mall-activity/shop-mall-activity";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/shop-mall-activity/shop-mall-activity.js";define("shopping/components/shop-mall-activity/shop-mall-activity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/request.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),e="/shopping/getMallActivityRecommendList";Component({properties:{shopOptions:{type:Object,observer:"_shopOptionsChange"},moduleConfig:{type:Object}},data:{showModule:!1,second:!1},methods:{_shopOptionsChange:function(t){this.activeInfo(t)},activeInfo:function(o){var a=this,s=o&&o.poiId;s&&(0,t.mtRequest)({url:t.MAPIhost+e,data:{mallId:s,mallIdL:s}}).then((function(t){if(t&&t.data.msg&&200==t.data.code&&t.data.msg.mallActivityRecommendList){var o=t.data.msg.mallActivityRecommendList||[];o.length&&(o.length>3?a.setData({toMore:!0,showClose:!0,toMoreText:t.data.msg.moreInfo,mallData:o,showModule:!0,blockName:t.data.msg.blockName,hasFollow:t.data.msg.hasFollow,moreInfo:t.data.msg.moreInfo}):a.setData({mallData:o,showModule:!0,hasFollow:t.data.msg.hasFollow,blockName:t.data.msg.blockName}))}else a.setData({showModule:!1}),console.log("活动信息为空！")})).catch((function(t){a.setData({showModule:!1}),console.log("活动信息err:",t)}))},toMoreOrLess:function(){this.data.showClose?this.setData({showClose:!1,toMoreText:"收起"}):this.setData({showClose:!0,toMoreText:this.data.moreInfo})},activeItemTap:function(t){o.navigateTo({url:t.currentTarget.dataset.url})}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/shop-mall-activity/shop-mall-activity.js'});require("shopping/components/shop-mall-activity/shop-mall-activity.js");$gwx24_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'maskShow']])
Z([a,[3,'share '],[[2,'?:'],[[7],[3,'rewardRules']],[1,'rules'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'rewardRules']],[[6],[[7],[3,'rewardRules']],[3,'length']]],[[7],[3,'optionShow']]])
Z([[7],[3,'optionShow']])
Z([3,'share-option'])
Z([3,'shareToFriend'])
Z([3,'customform-button'])
Z([3,'comp_share'])
Z([3,'share'])
Z([3,'option-image'])
Z([3,'https://p0.meituan.net/codeman/c5faea63e9a27ee2fb8bafbd8eae14f98446.png@90w_90h_80q'])
Z([3,'showShareFriend'])
Z([3,'option-item'])
Z(z[9])
Z([3,'https://p1.meituan.net/codeman/ae07a99fa223b69832e9145557570f318840.png@90w_90h_80q'])
Z(z[3])
Z([[2,'!'],[[7],[3,'optionShow']]])
Z([3,'closeOption'])
Z([3,'img-cancel'])
Z([3,'https://p1.meituan.net/codeman/78fe7a99db98420cb75682cbe3f65dbe729.png@60w_60h_80q'])
Z(z[16])
Z([3,'share-friend'])
Z([3,'made-pic'])
Z([3,'widthFix'])
Z([[7],[3,'tempFilePath']])
Z([3,'save-btn-image'])
Z(z[23])
Z([3,'https://p1.meituan.net/codeman/c66d3e2d4a50abadbbc04a081edf7b36116938.png@340w_90h_80q'])
Z([[7],[3,'isOpenSetting']])
Z([[2,'!'],[[7],[3,'isOpenSetting']]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_11=true;
var x=['./shopping/index/components/component-share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_11_1()
var cQG=_v()
_(r,cQG)
if(_oz(z,0,e,s,gg)){cQG.wxVkey=1
var oRG=_n('view')
_rz(z,oRG,'class',1,e,s,gg)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,2,e,s,gg)){lSG.wxVkey=1
}
var aTG=_v()
_(oRG,aTG)
if(_oz(z,3,e,s,gg)){aTG.wxVkey=1
var oXG=_n('view')
_rz(z,oXG,'class',4,e,s,gg)
var xYG=_mz(z,'button',['bindtap',5,'class',1,'data-share',2,'openType',3],[],e,s,gg)
var oZG=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(xYG,oZG)
_(oXG,xYG)
var f1G=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var c2G=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(f1G,c2G)
_(oXG,f1G)
_(aTG,oXG)
}
var tUG=_v()
_(oRG,tUG)
if(_oz(z,15,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(oRG,eVG)
if(_oz(z,16,e,s,gg)){eVG.wxVkey=1
var h3G=_mz(z,'image',['bindtap',17,'class',1,'src',2],[],e,s,gg)
_(eVG,h3G)
}
var bWG=_v()
_(oRG,bWG)
if(_oz(z,20,e,s,gg)){bWG.wxVkey=1
var o4G=_n('view')
_rz(z,o4G,'class',21,e,s,gg)
var l7G=_mz(z,'image',['class',22,'mode',1,'src',2],[],e,s,gg)
_(o4G,l7G)
var a8G=_mz(z,'image',['class',25,'mode',1,'src',2],[],e,s,gg)
_(o4G,a8G)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,28,e,s,gg)){c5G.wxVkey=1
}
var o6G=_v()
_(o4G,o6G)
if(_oz(z,29,e,s,gg)){o6G.wxVkey=1
}
c5G.wxXCkey=1
o6G.wxXCkey=1
_(bWG,o4G)
}
lSG.wxXCkey=1
aTG.wxXCkey=1
aTG.wxXCkey=3
tUG.wxXCkey=1
eVG.wxXCkey=1
eVG.wxXCkey=3
bWG.wxXCkey=1
bWG.wxXCkey=3
_(cQG,oRG)
}
cQG.wxXCkey=1
cQG.wxXCkey=3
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/index/components/component-share/index.wxml'] = [$gwx24_XC_11, './shopping/index/components/component-share/index.wxml'];else __wxAppCode__['shopping/index/components/component-share/index.wxml'] = $gwx24_XC_11( './shopping/index/components/component-share/index.wxml' );
	;__wxRoute = "shopping/index/components/component-share/index";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/index/components/component-share/index.js";define("shopping/index/components/component-share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./WXcanvas.js"),e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0});Component({properties:{resource:{type:Array},outfile:{type:Object},maskShow:{type:Boolean,observer:function(t){t&&this.triggerEvent("showShareOption",{})}},noReload:{type:Boolean,value:!1},showShareTips:{type:Boolean,default:!1},userShareStatus:{type:Boolean,default:!1},rewardRules:{type:String,default:""}},data:{maskShow:!0,optionShow:!0,factor:null,isOpenSetting:!1,tempFilePath:""},attached:function(){},methods:{shareToFriend:function(){this.triggerEvent("shareClick",{type:"share",btn_name:"分享给好友"})},showShareFriend:function(){if(this.triggerEvent("shareClick",{type:"share",btn_name:"生成海报"}),console.log("showShareTips",this.data.showShareTips,this.data.userShareStatus),this.data.showShareTips)return this.setData({headText:"生成海报",optionShow:!1,cav:new t.WXCanvas("poi_pic",this.$comp||this)}),void this.triggerEvent("makeShareFriendCode",{});this.setData({headText:"生成海报",optionShow:!1,cav:new t.WXCanvas("poi_pic",this.$comp||this)},this.canvasInit),this.triggerEvent("showShareFriend",{})},canvasInit:function(){var t=this;if(console.log("resource------",this.data.resource),!this.data.tempFilePath||this.data.noReload||this.data.showShareTips&&this.data.userShareStatus){this.data.noReload&&this.setData({tempFilePath:""});var a=this.data.cav,i=this.data.outfile,o=i.x,n=void 0===o?0:o,s=i.y,h=void 0===s?0:s,r=i.width,c=void 0===r?750:r,d=i.height,l=void 0===d?1056:d;a.clearRect(n,h,c,l),e.showLoading({title:"生成图片中"}),a.draw(this.data.resource).catch((function(a){t.close(),e.showToast({title:"图片生成失败，请重试",icon:"none",duration:2e3}),console.log(a)})).then((function(){var e=t.data.outfile,i=e.x,o=void 0===i?0:i,n=e.y,s=void 0===n?0:n,h=e.width,r=void 0===h?750:h,c=e.height,d=void 0===c?1056:c,l=e.filetype,p=void 0===l?"jpg":l,u=e.quality,v=void 0===u?1:u;return a.saveTempFile({x:o,y:s,width:r,height:d,fileType:p,quality:v})})).then((function(a){t.setData({tempFilePath:a}),e.hideLoading()}))}},saveImage:function(){var t=this;this.triggerEvent("shareClick",{type:"savePic",btn_name:"保存图片"}),this.data.tempFilePath&&this.data.cav.saveImageToPhotos(this.data.tempFilePath).then((function(){t.triggerEvent("saveShareImg",{}),t.close(),e.showToast({title:"已经成功保存到相册，可以分享啦",icon:"none",duration:3e3})})).catch((function(){t.setData({isOpenSetting:!0}),e.showToast({title:"请打开保存相册权限后重试",icon:"none",duration:3e3})}))},openShareSet:function(t){t.detail.authSetting&&t.detail.authSetting["scope.writePhotosAlbum"]&&(this.setData({isOpenSetting:!1}),this.saveImage())},closeOption:function(){this.close("close","closeBtn")},cancelOption:function(){this.close("cancel","cancelBtn")},close:function(t,a){this.setData({maskShow:!1,optionShow:!0}),e.hideLoading(),this.triggerEvent("hideMaskShare",{type:t,btn_name:a})},goRulePage:function(){e.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent("https://i.meituan.com/awp/hfe/block/95bf7e4eb77d/75163/index.html"))})}}});
},{isPage:false,isComponent:true,currentFile:'shopping/index/components/component-share/index.js'});require("shopping/index/components/component-share/index.js");$gwx24_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_12=true;
var x=['./shopping/index/components/formcover/formcover.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_12_1()
var e0G=_n('slot')
_(r,e0G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/index/components/formcover/formcover.wxml'] = [$gwx24_XC_12, './shopping/index/components/formcover/formcover.wxml'];else __wxAppCode__['shopping/index/components/formcover/formcover.wxml'] = $gwx24_XC_12( './shopping/index/components/formcover/formcover.wxml' );
	;__wxRoute = "shopping/index/components/formcover/formcover";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/index/components/formcover/formcover.js";define("shopping/index/components/formcover/formcover.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{source:{type:String,value:"pingtai"},formIdType:{type:String,value:"common"}},data:{source:"pingtai",formIdType:"common"}});
},{isPage:false,isComponent:true,currentFile:'shopping/index/components/formcover/formcover.js'});require("shopping/index/components/formcover/formcover.js");$gwx24_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[2,'>'],[[7],[3,'btnsNum']],[1,0]])
Z([3,'back-container'])
Z([3,'backContainer'])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'isPackedUp']],[1,'100rpx'],[[2,'?:'],[[2,'>'],[[7],[3,'sideBarHeight']],[1,0]],[[2,'+'],[[7],[3,'sideBarHeight']],[1,'px']],[[7],[3,'auto']]]]])
Z([[2,'!'],[[7],[3,'isPackedUp']]])
Z([a,[3,'quick-nav-spread '],[[2,'?:'],[[2,'==='],[[7],[3,'btnsNum']],[1,1]],[1,'single'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isShowSpreadBtn']],[1,'show'],[1,'hide']]])
Z([[7],[3,'showBackWeapp']])
Z([3,'submitHandler'])
Z([3,'back-home common-btn'])
Z([3,'weapp'])
Z([3,'common-icon back-home-icon'])
Z([[7],[3,'weappIcon']])
Z([[7],[3,'showRedBag']])
Z(z[7])
Z([3,'redbag-btn common-btn'])
Z([3,'redbag'])
Z([3,'common-icon redbag-icon'])
Z([3,'https://p0.meituan.net/travelcube/9e3396c6ce7555c3ec914aef1e35d5394324.png'])
Z([[2,'>'],[[7],[3,'btnsNum']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_13=true;
var x=['./shopping/index/components/mt-back/back.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_13_1()
var oBH=_v()
_(r,oBH)
if(_oz(z,0,e,s,gg)){oBH.wxVkey=1
var xCH=_mz(z,'view',['class',1,'id',1,'style',2],[],e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,4,e,s,gg)){oDH.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',5,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,6,e,s,gg)){cFH.wxVkey=1
var cIH=_mz(z,'button',['bindtap',7,'class',1,'data-type',2],[],e,s,gg)
var oJH=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(cIH,oJH)
_(cFH,cIH)
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,12,e,s,gg)){hGH.wxVkey=1
var lKH=_mz(z,'button',['bindtap',13,'class',1,'data-type',2],[],e,s,gg)
var aLH=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(lKH,aLH)
_(hGH,lKH)
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,18,e,s,gg)){oHH.wxVkey=1
}
cFH.wxXCkey=1
cFH.wxXCkey=3
hGH.wxXCkey=1
hGH.wxXCkey=3
oHH.wxXCkey=1
_(oDH,fEH)
}
else{oDH.wxVkey=2
}
oDH.wxXCkey=1
oDH.wxXCkey=3
_(oBH,xCH)
}
oBH.wxXCkey=1
oBH.wxXCkey=3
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/index/components/mt-back/back.wxml'] = [$gwx24_XC_13, './shopping/index/components/mt-back/back.wxml'];else __wxAppCode__['shopping/index/components/mt-back/back.wxml'] = $gwx24_XC_13( './shopping/index/components/mt-back/back.wxml' );
	;__wxRoute = "shopping/index/components/mt-back/back";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/index/components/mt-back/back.js";define("shopping/index/components/mt-back/back.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),e=getApp(),i=0,a=e.lx;Component({properties:{weappIcon:{type:String,value:"https://p1.meituan.net/travelcube/c843bad88cd28c6847b735d197992ceb1009.png"},weappText:{type:String,value:"首页"},weappUrl:{type:String,value:"/index/pages/mt/mt"},jumpType:{type:String,value:"switchTab"},poiId:{type:String},pageName:{type:String,value:""}},data:{showBackWeapp:!1,showRedBag:!1,isPackedUp:!1,btnsNum:0,sideBarHeight:0,isShowSpreadBtn:!0,isShowQuickText:!1,isDownArrowSpoted:!1},attached:function(){var t=this,e=this.properties.weappText;this.data.isPackedUp;this.portmConfig={},getCurrentPages&&1==getCurrentPages().length&&(this.setData({showBackWeapp:!0,btnsNum:this.data.btnsNum+1},(function(){t.judgeDownArrowSpoted()})),this.lxReport("moduleView","b_i40qmov0",!0,e))},methods:{submitHandler:function(e){var i=e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.type,a=this.properties,n=a.jumpType,o=a.weappText,s=a.weappUrl;if("weapp"===i)return t[n]({url:s}),void this.lxReport("moduleClick","b_ubil4ali",!0,o);"redbag"===i&&(t.navigateTo({url:"/dynamic-page/index?scene=activity-newuser&activityId=17&inner_source=poitz"}),this.lxReport("moduleClick","b_group_3jittnw8_mc",!0))},judgeDownArrowSpoted:function(){var t=this.data,e=t.isDownArrowSpoted,i=t.btnsNum,a=t.isPackedUp;i>1&&!e&&!a&&(this.lxReport("moduleView","b_cn40nn0x",!0,"下拉箭头按钮"),this.setData({isDownArrowSpoted:!0}))},lxReport:function(t,i,n,o){var s=this;e.getOpenId().then((function(e){var p={open_id:e};o&&(p.button_name=o),Boolean(n)&&(p=Object.assign({},p,{poi_id:s.properties.poiId})),a[t](i,p)}))},packUpNavigator:function(){var t=this;this.data.isPackedUp?this.setData({isPackedUp:!1,isShowQuickText:!1},(function(){setTimeout((function(){t.setData({isShowSpreadBtn:!0})}),100)})):this.data.isPackedUp||(this.createSelectorQuery().select("#backContainer").boundingClientRect((function(e){e&&(i=e.height,t.setData({sideBarHeight:i},(function(){t.setData({isShowSpreadBtn:!1},(function(){t.setData({isPackedUp:!0,isShowQuickText:!0})}))})))})).exec(),this.lxReport("moduleClick","b_ub1vkzm0",!0,"下拉箭头"))},requestPortmConfig:function(){var t=this,e=this.properties.pageName;(this.portmConfig={isSideBarContainerShow:!0,isCollectionBtnShow:!0,isShareBtnShow:!0,isRedbagBtnShow:!1}).isRedbagBtnShow&&"poi"===e&&(this.setData({showRedBag:!0,btnsNum:this.data.btnsNum+1},(function(){t.judgeDownArrowSpoted()})),this.lxReport("moduleView","b_group_3jittnw8_mv",!0))}}});
},{isPage:false,isComponent:true,currentFile:'shopping/index/components/mt-back/back.js'});require("shopping/index/components/mt-back/back.js");$gwx24_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[2,'?:'],[[7],[3,'isCallAppInPoi']],[[7],[3,'frontImgToAppUrl']],[1,'']])
Z([3,'launchAppError'])
Z([3,'handleClick'])
Z([3,'poi-head'])
Z([3,'headImage'])
Z([3,'headImg'])
Z([[2,'?:'],[[6],[[7],[3,'album']],[3,'length']],[[2,'+'],[1,'/mt/pages/poi/album?id\x3d'],[[7],[3,'id']]],[1,'']])
Z([3,'none'])
Z([[2,'?:'],[[7],[3,'isCallAppInPoi']],[1,'launchApp'],[1,'']])
Z([3,'poi-head-img-view'])
Z([[2,'>'],[[6],[[7],[3,'album']],[3,'length']],[1,0]])
Z([3,'inter-pics'])
Z([3,'https://p0.meituan.net/wxapp/cc53038aa707edc2971eb8028612d1ce2435.png'])
Z(z[10])
Z([3,'headImgErr'])
Z([3,'poi-head-img'])
Z([[6],[[7],[3,'poi']],[3,'headIcon']])
Z([3,'poi-basic-info'])
Z([3,'poi-top-info'])
Z([[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,0]])
Z([3,'poi-score-line'])
Z([[10],[[7],[3,'poi']]])
Z([3,'score-tpl'])
Z([[6],[[7],[3,'poi']],[3,'score']])
Z([[6],[[7],[3,'poi']],[3,'avgPrice']])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([3,'showOrHideMaskShare'])
Z([3,'poi-share'])
Z([3,'share-icon'])
Z([3,'https://p1.meituan.net/codeman/ec4203f0766b190043a62dde0931ee811728.png'])
Z([3,'true'])
Z([3,'handleCollect'])
Z([3,'collect'])
Z([[7],[3,'id']])
Z([3,'1'])
Z([3,'10'])
Z([3,'mall-service-info'])
Z([[7],[3,'poiInfoParams']])
Z([3,'poi-addr'])
Z([[6],[[7],[3,'poi']],[3,'address']])
Z([3,'openMap'])
Z([3,'poi-info-item-2'])
Z(z[43])
Z([[6],[[7],[3,'poi']],[3,'lat']])
Z([[6],[[7],[3,'poi']],[3,'lng']])
Z([[6],[[7],[3,'poi']],[3,'name']])
Z([3,'address'])
Z([3,'poi-icon'])
Z([3,'https://p0.meituan.net/wxapp/412d290f253b2caeb7710f325e5251a9906.png'])
Z([[7],[3,'dacheUrl']])
Z([3,'goToDache'])
Z([3,'icon-dache'])
Z([3,'dache-image'])
Z([3,'dache-text'])
Z([3,'https://p0.meituan.net/travelcube/546442d7023d2cc8e6995afc8f0f1fa92515.png'])
Z([3,'image-icon'])
Z([3,'https://p0.meituan.net/travelcube/8d548f3d975f31753c82efca0f6457121362.png'])
Z([[6],[[7],[3,'poi']],[3,'phone']])
Z([3,'callShopPhone'])
Z([3,'icon-phone'])
Z(z[61])
Z([3,'phone'])
Z(z[51])
Z([3,'https://p1.meituan.net/travelcube/8cdab596126f0cdd9332b91a3aad14b9999.png'])
Z([[6],[[7],[3,'poiInfoParams']],[3,'poiId']])
Z([3,'shoppingmall_deal_shelf'])
Z(z[68])
Z([3,'mall-sales'])
Z(z[41])
Z([3,'shop-mall-activity'])
Z(z[41])
Z([3,'mall-poi-nav'])
Z(z[41])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'poi']]],[[8],'positiveRating',[[7],[3,'positiveRating']]]],[[8],'scoreRank',[[7],[3,'scoreRank']]]],[[8],'tags',[[7],[3,'tags']]]],[[8],'comments',[[7],[3,'comments']]]],[[8],'commentsTotal',[[7],[3,'commentsTotal']]]],[[8],'currentType',[[7],[3,'currentType']]]],[[8],'from',[1,'poi']]],[[8],'type',[1,'feedback']]],[[8],'genre',[1,'feedback']]],[[8],'moduleClick',[[7],[3,'moduleClick']]]],[[8],'isCallAppInPoi',[[7],[3,'isCallAppInPoi']]]],[[8],'handleClick',[[7],[3,'handleClick']]]],[[8],'launchAppError',[[7],[3,'launchAppError']]]],[[8],'feedbackListToAppUrl',[[7],[3,'feedbackListToAppUrl']]]],[[8],'feedbackDetailToAppUrl',[[7],[3,'feedbackDetailToAppUrl']]]])
Z([3,'user-feedback'])
Z([[2,'>'],[[6],[[7],[3,'nears']],[3,'length']],[1,0]])
Z([[7],[3,'nears']])
Z([[7],[3,'index']])
Z([[2,'?:'],[[7],[3,'isCallAppInPoi']],[[6],[[7],[3,'item']],[3,'url']],[1,'']])
Z(z[1])
Z(z[2])
Z([3,'deal-item'])
Z([3,'nearRecommend'])
Z([[6],[[7],[3,'item']],[3,'_id']])
Z(z[81])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'+'],[1,'/gc/pages/deal/dealdetail/dealdetail?dealid\x3d'],[[6],[[7],[3,'item']],[3,'_id']]])
Z(z[7])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'tag'])
Z([[6],[[7],[3,'item']],[3,'tags']])
Z(z[81])
Z([[7],[3,'tag']])
Z([3,'poi'])
Z(z[37])
Z(z[30])
Z([[7],[3,'isShareMaskShow']])
Z([[7],[3,'shareOutFile']])
Z([[7],[3,'shareResource']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_14=true;
var x=['./shopping/pages/poi/poi.wxml','../../tpls/feedback/feedback2.wxml','../../tpls/icon/icon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_14_1()
var eNH=e_[x[0]].i
_ai(eNH,x[1],e_,x[0],1,2)
_ai(eNH,x[2],e_,x[0],1,53)
var xQH=_mz(z,'button',['appParameter',0,'binderror',1,'bindtap',1,'class',2,'data-genre',3,'data-type',4,'data-url',5,'hoverClass',6,'openType',7],[],e,s,gg)
var oRH=_n('view')
_rz(z,oRH,'class',9,e,s,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,10,e,s,gg)){fSH.wxVkey=1
var hUH=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(fSH,hUH)
}
var cTH=_v()
_(oRH,cTH)
if(_oz(z,13,e,s,gg)){cTH.wxVkey=1
}
var oVH=_mz(z,'image',['binderror',14,'class',1,'src',2],[],e,s,gg)
_(oRH,oVH)
fSH.wxXCkey=1
fSH.wxXCkey=3
cTH.wxXCkey=1
_(xQH,oRH)
_(r,xQH)
var cWH=_n('view')
_rz(z,cWH,'class',17,e,s,gg)
var oXH=_n('view')
_rz(z,oXH,'class',18,e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,19,e,s,gg)){lYH.wxVkey=1
var aZH=_n('view')
_rz(z,aZH,'class',20,e,s,gg)
var b3H=_v()
_(aZH,b3H)
var o4H=_oz(z,22,e,s,gg)
var x5H=_gd(x[0],o4H,e_,d_)
if(x5H){
var o6H=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
b3H.wxXCkey=3
x5H(o6H,o6H,b3H,gg)
gg.f=cur_globalf
}
else _w(o4H,x[0],1,1059)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,23,e,s,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
if(_oz(z,24,e,s,gg)){e2H.wxVkey=1
}
t1H.wxXCkey=1
e2H.wxXCkey=1
_(lYH,aZH)
}
else{lYH.wxVkey=2
var f7H=_n('view')
_rz(z,f7H,'class',25,e,s,gg)
var o0H=_v()
_(f7H,o0H)
var cAI=_oz(z,27,e,s,gg)
var oBI=_gd(x[0],cAI,e_,d_)
if(oBI){
var lCI=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
o0H.wxXCkey=3
oBI(lCI,lCI,o0H,gg)
gg.f=cur_globalf
}
else _w(cAI,x[0],1,1405)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,28,e,s,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,29,e,s,gg)){h9H.wxVkey=1
}
c8H.wxXCkey=1
h9H.wxXCkey=1
_(lYH,f7H)
}
var aDI=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var tEI=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(aDI,tEI)
_(oXH,aDI)
var eFI=_mz(z,'collection',['bigIcon',34,'bind:handleCollect',1,'data-type',2,'oId',3,'type',4,'uniqueType',5],[],e,s,gg)
_(oXH,eFI)
lYH.wxXCkey=1
_(cWH,oXH)
var bGI=_mz(z,'mall-service-info',['id',40,'shopOptions',1],[],e,s,gg)
_(cWH,bGI)
var oHI=_n('view')
_rz(z,oHI,'class',42,e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,43,e,s,gg)){xII.wxVkey=1
var cLI=_mz(z,'view',['bindtap',44,'class',1,'data-address',2,'data-lat',3,'data-lng',4,'data-title',5,'data-type',6],[],e,s,gg)
var hMI=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(cLI,hMI)
_(xII,cLI)
}
var oJI=_v()
_(oHI,oJI)
if(_oz(z,53,e,s,gg)){oJI.wxVkey=1
var oNI=_mz(z,'view',['bindtap',54,'class',1],[],e,s,gg)
var cOI=_n('view')
_rz(z,cOI,'class',56,e,s,gg)
var oPI=_mz(z,'image',['class',57,'src',1],[],e,s,gg)
_(cOI,oPI)
var lQI=_mz(z,'image',['class',59,'src',1],[],e,s,gg)
_(cOI,lQI)
_(oNI,cOI)
_(oJI,oNI)
}
var fKI=_v()
_(oHI,fKI)
if(_oz(z,61,e,s,gg)){fKI.wxVkey=1
var aRI=_mz(z,'view',['bindtap',62,'class',1,'data-phone',2,'data-type',3],[],e,s,gg)
var tSI=_mz(z,'image',['class',66,'src',1],[],e,s,gg)
_(aRI,tSI)
_(fKI,aRI)
}
xII.wxXCkey=1
xII.wxXCkey=3
oJI.wxXCkey=1
oJI.wxXCkey=3
fKI.wxXCkey=1
fKI.wxXCkey=3
_(cWH,oHI)
_(r,cWH)
var bOH=_v()
_(r,bOH)
if(_oz(z,68,e,s,gg)){bOH.wxVkey=1
var eTI=_mz(z,'deal-shelf',['sceneCode',69,'shopId',1],[],e,s,gg)
_(bOH,eTI)
}
var bUI=_mz(z,'mall-sales',['id',71,'shopOptions',1],[],e,s,gg)
_(r,bUI)
var oVI=_mz(z,'shop-mall-activity',['id',73,'shopOptions',1],[],e,s,gg)
_(r,oVI)
var xWI=_mz(z,'mall-poi-nav',['id',75,'shopOptions',1],[],e,s,gg)
_(r,xWI)
var oXI=_n('formcover')
var fYI=_v()
_(oXI,fYI)
var cZI=_oz(z,78,e,s,gg)
var h1I=_gd(x[0],cZI,e_,d_)
if(h1I){
var o2I=_1z(z,77,e,s,gg) || {}
var cur_globalf=gg.f
fYI.wxXCkey=3
h1I(o2I,o2I,fYI,gg)
gg.f=cur_globalf
}
else _w(cZI,x[0],1,3458)
_(r,oXI)
var oPH=_v()
_(r,oPH)
if(_oz(z,79,e,s,gg)){oPH.wxVkey=1
var c3I=_n('formcover')
var o4I=_v()
_(c3I,o4I)
var l5I=function(t7I,a6I,e8I,gg){
var o0I=_mz(z,'button',['appParameter',82,'binderror',1,'bindtap',2,'class',3,'data-genre',4,'data-id',5,'data-index',6,'data-type',7,'data-url',8,'hoverClass',9,'openType',10],[],t7I,a6I,gg)
var xAJ=_n('image')
_rz(z,xAJ,'src',93,t7I,a6I,gg)
_(o0I,xAJ)
var oBJ=_v()
_(o0I,oBJ)
var fCJ=function(hEJ,cDJ,oFJ,gg){
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,97,hEJ,cDJ,gg)){oHJ.wxVkey=1
}
oHJ.wxXCkey=1
return oFJ
}
oBJ.wxXCkey=2
_2z(z,95,fCJ,t7I,a6I,gg,oBJ,'tag','index','{{ index }}')
_(e8I,o0I)
return e8I
}
o4I.wxXCkey=4
_2z(z,80,l5I,e,s,gg,o4I,'item','index','{{ index }}')
_(oPH,c3I)
}
var lIJ=_mz(z,'mt-back',['pageName',98,'poiId',1],[],e,s,gg)
_(r,lIJ)
var aJJ=_mz(z,'mt-share',['bind:hideMaskShare',100,'maskShow',1,'outfile',2,'resource',3],[],e,s,gg)
_(r,aJJ)
bOH.wxXCkey=1
bOH.wxXCkey=3
oPH.wxXCkey=1
oPH.wxXCkey=3
eNH.pop()
eNH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/pages/poi/poi.wxml'] = [$gwx24_XC_14, './shopping/pages/poi/poi.wxml'];else __wxAppCode__['shopping/pages/poi/poi.wxml'] = $gwx24_XC_14( './shopping/pages/poi/poi.wxml' );
	;__wxRoute = "shopping/pages/poi/poi";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/pages/poi/poi.js";define("shopping/pages/poi/poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shopping",{privacyMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../utils/commonPoi.js"),o=require("../../utils/util.js"),n=require("./poi-share.js").getShareImgData,r=getApp(),c=r.lx,p="https://p0.meituan.net/wxapp/2dd4bab98b12b409c29a1738ecb750b421963.png";t({extraData:{poiId:""},data:{source:"",id:"",album:[],poi:{headIcon:p},dacheUrl:"",frontImgToAppUrl:"",isCallAppInPoi:!1,poiInfoParams:{poiId:null},isShareMaskShow:!1,tags:[],currentType:1,feedbackListToAppUrl:"",feedbackDetailToAppUrl:"",nears:[],shopType:null},scrollTop:0,onLoad:function(a){var e=this;r.globalData&&!r.globalData.token?r.accountSDK.login().then((function(){e.init(a)})):this.init(a)},init:function(t){var n=this;e.showLoading({title:"加载中..."});var c=null;if(t.scene){var p=decodeURIComponent(t.scene);c=o.getParam("id",p)}this.extraData.poiId=t.id||c,this.setData({poiInfoParams:{poiId:this.extraData.poiId},source:t.gc_source||""}),Promise.all([i.getAllPoiInfo.call(this)]).then((function(t){var c=a(t,1)[0],p=void 0===c?{}:c,s=p?p.data:{},l=s.data,d=void 0===l?{}:l,h=s.code,u=void 0===h?0:h,g=s.error;if(-1===u)console.error("request poiinfo error",p);else if(401===u)o.reLogin(n.extraData.poiId);else if(g)401===g.code&&o.reLogin(n.extraData.poiId);else{var m=d.baseInfo,I=void 0===m?{}:m;if(n.getBasicInfo(n.extraData.poiId,{data:I}),i.getDacheInfo.call(n,I,"MTMP_DAOZONG_POI_DETAIL_PAGE"),i.loadPageData.call(n,n.extraData.poiId),I.nodata)e.switchTab({url:"/index/pages/mt/mt"});else{var f=r.globalData.appShareId,w=f?f+"___":"",D=I.showType,b=r.globalData.abTestParam,_=b?"___"+b:"",A="imeituan://www.meituan.com/album/poi?id=".concat(n.extraData.poiId,"&lch=","".concat(w,"agroup_bWXApp_cPOI_dalbum")),P="imeituan://www.meituan.com/gc/poi/detail?id=".concat(n.extraData.poiId,"&showtype=").concat(D,"&lch=","".concat(w,"agroup_bWXApp_cPOI_dTC").concat(_)),T="imeituan://www.meituan.com/gc/poi/detail?id=".concat(n.extraData.poiId,"&showtype=").concat(D,"&lch=","".concat(w,"agroup_bWXApp_cPOI_dAN").concat(_));n.setData({id:n.extraData.poiId,isCallAppInPoi:i.judgeCallAppInPoi(),feedbackListToAppUrl:"imeituan://www.meituan.com/reviewlist?referid=".concat(n.extraData.poiId,"&refertype=0&lch=").concat(w,"agroup_bWXApp_cPOI_duserreview"),feedbackDetailToAppUrl:"imeituan://www.meituan.com/feed/detail?lch=".concat(w,"agroup_bWXApp_cPOI_duserreview&type=1"),appUrlInPopup:P,appUrlInBottomBtn:T,frontImgToAppUrl:A,shopType:D}),e.hideLoading()}}}))},onShow:function(){c.pageView("c_shopping_uyrdkmwq",{poi_id:this.extraData.poiId,source:this.data.source})},getBasicInfo:function(a,e){var t=this,o=i.getPoiBasicInfo.call(this,e);o&&o.id||(o.id=a),this.setData({poi:o}),r.getCityInfo({useIpGeo:!0}).then((function(a){i.getNear.call(t,a,o)}))},handleClick:function(a){i.handleClick.call(this,a)},launchAppError:function(a){i.launchAppError.call(this,a)},headImgErr:function(){this.setData({"poi.headIcon":p})},showOrHideMaskShare:function(){var a=this;this.data.shareResource?this.setData({isShareMaskShow:!this.data.isShareMaskShow}):n(this.data.poi).then((function(e){a.setData({isShareMaskShow:!a.data.isShareMaskShow,shareOutFile:{filetype:"jpg",quality:1,x:0,y:0,width:750,height:1056},shareResource:e})}))},handleCollect:function(){},openMap:function(a){i.openLocation.call(this,a)},goToDache:function(){e.navigateTo({url:this.data.dacheUrl})},callShopPhone:function(a){o.callShopPhone(a)},checkType:function(a){var e=parseInt(a.currentTarget.dataset.type);i.getComment.call(this,e)},showFeedbackImg:function(a){i.showFeedbackImg.call(this,a)},commentFlod:function(a){i.commentFlod.call(this,a)},onShareAppMessage:function(){var a=this.data.poi,e=a&&a.headIcon;return e&&(e=o.fixImageUrl(e)),{title:a.name,desc:a.address,path:"/shopping/pages/poi/poi?id=".concat(a.id),imageUrl:e}},onPageScroll:function(a){var e=a.scrollTop;this.scrollTop=e||0}});
},{isPage:true,isComponent:true,currentFile:'shopping/pages/poi/poi.js'});require("shopping/pages/poi/poi.js");